// src/reduce.js
import fs from "fs";
import path from "path";
import sharp from "sharp";

export const reduceImageHelper = async ({ imagePath, quality, size, format, overwrite }) => {
    const imageBuffer = fs.readFileSync(imagePath);
    const originalSizeKB = imageBuffer.length / 1024;

    const inputExt = path.extname(imagePath);
    const dir = path.dirname(imagePath);

    const rawName = path.basename(imagePath, inputExt).replace(/-reduced$/, "");
    const targetFormat = (format || inputExt.replace(".", "")).toLowerCase();
    const outputExt = `.${targetFormat}`;

    const outputName = overwrite
        ? `${rawName}${outputExt}`
        : `${rawName}-reduced${outputExt}`;

    const outputPath = path.join(dir, outputName);

    let currentQuality = quality;
    let outputBuffer = imageBuffer;
    let outputSizeKB = originalSizeKB;

    while (outputSizeKB > size && currentQuality > 1) {
        let pipeline = sharp(imageBuffer);

        switch (targetFormat) {
            case "jpg":
            case "jpeg":
                pipeline = pipeline.jpeg({
                    quality: currentQuality,
                    mozjpeg: true
                });
                break;
            case "png":
                pipeline = pipeline.png({
                    compressionLevel: 9,
                    quality: currentQuality,
                });
                break;
            case "webp":
                pipeline = pipeline.webp({
                    quality: currentQuality,
                    effort: 6
                });
                break;
            case "avif":
                pipeline = pipeline.avif({
                    quality: currentQuality,
                    effort: 9
                });
                break;
            default:
                throw new Error("UNSUPPORTED_FORMAT");
        }

        outputBuffer = await pipeline.toBuffer();
        outputSizeKB = outputBuffer.length / 1024;

        if (outputSizeKB > size * 2) {
            currentQuality -= 10;
        } else if (outputSizeKB > size * 1.5) {
            currentQuality -= 5;
        } else {
            currentQuality -= 2;
        }
    }

    fs.writeFileSync(outputPath, outputBuffer);

    if (overwrite && outputPath !== imagePath) {
        fs.unlinkSync(imagePath);
    }

    return {
        input: path.basename(imagePath),
        output: outputName,
        originalSizeKB,
        finalSizeKB: outputSizeKB,
        overwritten: overwrite
    };
};