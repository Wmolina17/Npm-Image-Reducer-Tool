#!/usr/bin/env node
import { reduceImageHelper } from "../src/reduce.js";
import { resolveImages } from "../src/files.js";
import path from "path";
import { errorFormatNotSupported, errorUnexpected, banner, line, showConfig, showSuccess, errorMissingParams, errorImageRequired, errorInvalidQuality, errorInvalidSize, errorFileNotFound, showMultipleSuccess, showProcessing, showGeneralInfo } from "../src/console.js";

const args = process.argv.slice(2);
const VALID_FORMATS = ["jpg", "jpeg", "png", "webp", "avif"];

if (args[0] == "--info") {
    showGeneralInfo()
    process.exit(1);
}

let values = {
    images: [],
    quality: 0,
    size: 0,
    format: "",
    overwrite: false
};

banner();

if (args.length < 6) {
    errorMissingParams();
    process.exit(1);
}

for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    if (arg === "-i") {
        i++;
        while (args[i] && !args[i].startsWith("-")) {
            values.images.push(args[i]);
            i++;
        }
        i--;
        continue;
    }

    if (arg === "-q") values.quality = Number(args[i + 1]);
    if (arg === "-s") values.size = Number(args[i + 1]);
    if (arg === "-format") values.format = args[i + 1];
    if (arg === "-overwrite") values.overwrite = true;
}


if (values.format && !VALID_FORMATS.includes(values.format)) {
    errorFormatNotSupported(values.format)
    process.exit(1);
}

if (!values.images.length) {
    errorImageRequired();
    process.exit(1);
}

if (!values.quality || values.quality < 1 || values.quality > 100) {
    errorInvalidQuality();
    process.exit(1);
}

if (!values.size || values.size <= 0) {
    errorInvalidSize();
    process.exit(1);
}

let images = [];

try {
    if (values.images.length === 1 && values.images[0] === "all") {
        images = resolveImages("all");
    } else {
        images = values.images.flatMap(img => resolveImages(img));
    }
} catch (err) {
    if (err.message === "FILE_NOT_FOUND") {
        errorFileNotFound();
        process.exit(1);
    }
    throw err;
}

showConfig({
    image: images.length === 1
        ? path.basename(images[0])
        : `${images.length} images`,
    quality: values.quality,
    size: values.size,
    format: values.format,
    overwrite: values.overwrite,
});

const isMultiple = images.length > 1;
let index = 1;
const results = [];

showProcessing(images.length)

for (const imagePath of images) {
    try {
        const result = await reduceImageHelper({
            imagePath,
            quality: values.quality,
            size: values.size,
            format: values.format,
            overwrite: values.overwrite,
        });

        console.log(`[${index}/${images.length}] ${result.input}`);

        if (!isMultiple) {
            showSuccess(result.output, result.finalSizeKB);
        } else {
            results.push({
                output: result.output,
                finalSizeKB: result.finalSizeKB
            });
            index++;
        }

    } catch (err) {
        errorUnexpected(err.message)
        line();
    }
}

if (isMultiple) {
    showMultipleSuccess(results);
}