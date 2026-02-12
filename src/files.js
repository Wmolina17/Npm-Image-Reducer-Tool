import fs from "fs";
import path from "path";

const VALID_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".avif"];

export const resolveImages = (input) => {
    const cwd = process.cwd();
    const fullPath = path.resolve(cwd, input);

    if (input === "all") {
        return fs
            .readdirSync(cwd)
            .filter(file => {
                const ext = path.extname(file).toLowerCase();
                return (
                    VALID_EXTENSIONS.includes(ext) &&
                    !file.includes("-reduced")
                );
            })
            .map(file => path.join(cwd, file));
    }

    if (!fs.existsSync(fullPath)) {
        throw new Error("FILE_NOT_FOUND");
    }

    const stats = fs.statSync(fullPath);

    if (stats.isDirectory()) {
        return fs
            .readdirSync(fullPath)
            .filter(file => {
                const ext = path.extname(file).toLowerCase();
                return (
                    VALID_EXTENSIONS.includes(ext) &&
                    !file.includes("-reduced")
                );
            })
            .map(file => path.join(fullPath, file));
    }

    return [fullPath];
};
