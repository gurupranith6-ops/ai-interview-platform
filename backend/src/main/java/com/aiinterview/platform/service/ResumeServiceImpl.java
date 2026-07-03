package com.aiinterview.platform.service;

import com.aiinterview.platform.client.GeminiClient;
import com.aiinterview.platform.dto.ResumeAnalysisResponse;
import com.aiinterview.platform.entity.Resume;
import com.aiinterview.platform.entity.ResumeAnalysis;
import com.aiinterview.platform.entity.User;
import com.aiinterview.platform.repository.ResumeAnalysisRepository;
import com.aiinterview.platform.repository.ResumeRepository;
import com.aiinterview.platform.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Optional;
import java.util.UUID;

@Service
public class ResumeServiceImpl implements ResumeService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ResumeRepository resumeRepository;

    @Autowired
    private ResumeAnalysisRepository resumeAnalysisRepository;

    @Autowired
    private GeminiClient geminiClient;

    @Override
    @Transactional
    public ResumeAnalysisResponse uploadAndAnalyze(String email, MultipartFile file, String targetRole) throws IOException {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));

        String fileName = file.getOriginalFilename() != null ? file.getOriginalFilename() : "resume.txt";
        String fileType = file.getContentType() != null ? file.getContentType() : "text/plain";
        byte[] fileBytes = file.getBytes();

        // Create uploads directory if not exists
        File uploadDir = new File("uploads/resumes");
        if (!uploadDir.exists()) {
            uploadDir.mkdirs();
        }

        // Save raw file bytes to local workspace disk
        String uniqueFileName = UUID.randomUUID().toString() + "_" + fileName;
        Path targetPath = Paths.get("uploads/resumes", uniqueFileName);
        Files.write(targetPath, fileBytes);

        String filePath = targetPath.toAbsolutePath().toString();

        // 1. Extract text from uploaded document bytes
        String parsedText = extractText(fileBytes, fileName);

        // Save plain text representation to disk for easy future access by other services
        Files.writeString(Paths.get(filePath + ".txt"), parsedText);

        // 2. Query Gemini / Mock analyzer
        ResumeAnalysisResponse analysisResponse = geminiClient.analyzeResume(parsedText, targetRole);

        // 3. Save Resume record
        Resume resume = Resume.builder()
                .user(user)
                .fileName(fileName)
                .filePath(filePath)
                .fileType(fileType)
                .build();
        resume = resumeRepository.save(resume);

        // 4. Save Analysis record
        ResumeAnalysis analysis = ResumeAnalysis.builder()
                .resume(resume)
                .atsScore(analysisResponse.getAtsScore())
                .summary(analysisResponse.getSummary())
                .strengths(analysisResponse.getStrengths())
                .weaknesses(analysisResponse.getWeaknesses())
                .missingSkills(analysisResponse.getMissingSkills())
                .suggestions(analysisResponse.getSuggestions())
                .build();
        analysis = resumeAnalysisRepository.save(analysis);

        // Populate filename and upload timestamp to response DTO
        analysisResponse.setFileName(fileName);
        analysisResponse.setUploadedAt(analysis.getAnalyzedAt());

        return analysisResponse;
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<ResumeAnalysisResponse> getLatestAnalysis(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));

        return resumeRepository.findFirstByUserIdOrderByUploadedAtDesc(user.getId())
                .flatMap(resume -> resumeAnalysisRepository.findByResumeId(resume.getId())
                        .map(analysis -> ResumeAnalysisResponse.builder()
                                .atsScore(analysis.getAtsScore())
                                .summary(analysis.getSummary())
                                .strengths(analysis.getStrengths())
                                .weaknesses(analysis.getWeaknesses())
                                .missingSkills(analysis.getMissingSkills())
                                .suggestions(analysis.getSuggestions())
                                .fileName(resume.getFileName())
                                .uploadedAt(analysis.getAnalyzedAt())
                                .build()));
    }

    private String extractText(byte[] bytes, String fileName) throws IOException {
        String ext = getFileExtension(fileName);
        try (InputStream is = new ByteArrayInputStream(bytes)) {
            if ("pdf".equalsIgnoreCase(ext)) {
                return extractTextFromPdf(bytes);
            } else if ("docx".equalsIgnoreCase(ext)) {
                return extractTextFromDocx(is);
            } else {
                return new String(bytes, StandardCharsets.UTF_8);
            }
        }
    }

    private String extractTextFromPdf(byte[] bytes) throws IOException {
        try (org.apache.pdfbox.pdmodel.PDDocument document = org.apache.pdfbox.Loader.loadPDF(bytes)) {
            org.apache.pdfbox.text.PDFTextStripper stripper = new org.apache.pdfbox.text.PDFTextStripper();
            return stripper.getText(document);
        }
    }

    private String extractTextFromDocx(InputStream inputStream) throws IOException {
        try (org.apache.poi.xwpf.usermodel.XWPFDocument doc = new org.apache.poi.xwpf.usermodel.XWPFDocument(inputStream)) {
            org.apache.poi.xwpf.extractor.XWPFWordExtractor extractor = new org.apache.poi.xwpf.extractor.XWPFWordExtractor(doc);
            return extractor.getText();
        }
    }

    private String getFileExtension(String fileName) {
        int index = fileName.lastIndexOf('.');
        if (index > 0) {
            return fileName.substring(index + 1);
        }
        return "";
    }
}
