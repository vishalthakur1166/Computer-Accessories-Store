package com.billingSytsem.ServicesImp;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.billingSytsem.Services.FileUploadService;

import java.io.File;
import java.io.IOException;
import java.util.UUID;

@Service
public class FileUploadServiceImp implements FileUploadService {

    // Folder where files will be stored
    private final String uploadDir = System.getProperty("user.dir") + "/uploads";

    public String uploadFile(MultipartFile file) {
        try {
            // ✅ Create the uploads folder if it doesn’t exist
            File dir = new File(uploadDir);
            if (!dir.exists()) {
                dir.mkdirs();
            }

            // ✅ Give unique name to avoid conflicts
            String fileName = UUID.randomUUID() + "_" + file.getOriginalFilename();

            // ✅ Destination path
            File dest = new File(dir, fileName);

            // ✅ Save file
            file.transferTo(dest);

            // return path or name
            return dest.getAbsolutePath();

        } catch (IOException e) {
            throw new RuntimeException("File upload failed: " + e.getMessage(), e);
        }
    }
}
