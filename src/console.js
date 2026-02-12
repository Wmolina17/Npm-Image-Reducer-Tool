import chalk from 'chalk';

const colors = {
    primary: chalk.cyan,
    success: chalk.green,
    error: chalk.red,
    warning: chalk.yellow,
    muted: chalk.gray,
    bold: chalk.bold,
    dim: chalk.dim
};

const symbols = {
    success: '✓',
    error: '✗',
    info: 'ℹ',
    arrow: '→',
    bullet: '•'
};

export const banner = () => {
    console.log(colors.success(`
██████ ▄██▄▄██▄ ▄████▄ ▄██████ ▄█████   ████████ ▄█████▄ ▄█████▄ ██    
  ██   ██ ██ ██ ██  ██ ██      ██          ██    ██   ██ ██   ██ ██    
  ██   ██ ██ ██ ██  ██ ██  ███ █████       ██    ██   ██ ██   ██ ██    
  ██   ██ ██ ██ ██████ ██   ██ ██          ██    ██   ██ ██   ██ ██    
██████ ██ ██ ██ ██  ██ ▀█████▀ ▀█████      ██    ▀█████▀ ▀█████▀ ██████
`));
    console.log(colors.success('Version 1.0.0'));
};

export const line = () => {
    console.log(colors.muted('─'.repeat(60)));
};

export const section = (title) => {
    console.log('');
    console.log(colors.bold(title));
    line();
};

export const errorMissingParams = () => {
    console.log('');
    console.log(colors.error(`${symbols.error} Missing required parameters`));
    console.log('');
    console.log('Usage:');
    console.log(colors.muted('  img-reducer-tool -i <image> -q <quality> -s <size>'));
    console.log('');
    console.log('Required parameters:');
    console.log(`  ${colors.bold('-i')}  ${colors.dim('Image file path')}`);
    console.log(`  ${colors.bold('-q')}  ${colors.dim('Quality (1-100)')}`);
    console.log(`  ${colors.bold('-s')}  ${colors.dim('Target size in KB')}`);
    console.log('');
    console.log(colors.muted('Run --info for detailed documentation'));
    console.log('');
};

export const errorImageRequired = () => {
    console.log('');
    console.log(colors.error(`${symbols.error} Image path is required`));
    console.log(colors.muted('  Use -i to specify an image file'));
    console.log('');
};

export const errorFormatNotSupported = (format) => {
    console.log('');
    console.log(colors.error(`${symbols.error} This format is not supported: ${format}`));

    section('Supported Formats');
    console.log('jpg, jpeg, png, webp, avif');
    console.log('');
    console.log(colors.muted('Run --info for detailed documentation'));
    console.log('');
};

export const errorUnexpected = (error) => {
    console.log('');
    console.log(colors.error(`Unexpected error: ${error}`));
    console.log('');
    console.log(colors.muted('Run --info for detailed documentation'));
    console.log('');
};

export const errorInvalidQuality = () => {
    console.log('');
    console.log(colors.error(`${symbols.error} Invalid quality value`));
    console.log(colors.muted('  Quality must be between 1 and 100'));
    console.log('');
    console.log(colors.muted('Run --info for detailed documentation'));
    console.log('');
};

export const errorInvalidSize = () => {
    console.log('');
    console.log(colors.error(`${symbols.error} Invalid size value`));
    console.log(colors.muted('  Size must be greater than 0 (in KB)'));
    console.log('');
    console.log(colors.muted('Run --info for detailed documentation'));
    console.log('');
};

export const errorFileNotFound = () => {
    console.log('');
    console.log(colors.error(`${symbols.error} Image file not found`));
    console.log(colors.muted('  Please verify the file path'));
    console.log('');
    console.log(colors.muted('Run --info for detailed documentation'));
    console.log('');
};

export const showConfig = ({ image, quality, size, format, overwrite }) => {
    section('Configuration');
    console.log(`File:            ${colors.primary(image)}`);
    console.log(`Quality:         ${colors.primary(quality + '%')}`);
    console.log(`Target size:     ${colors.primary(size + ' KB')}`);
    console.log(`Format change:   ${format ? colors.success('Yes') : colors.muted('No')}`);
    console.log(`Overwrite:       ${overwrite ? colors.warning('Yes') : colors.muted('No')}`);
    line();
};

export const showProcessing = (length) => {
    const imageText = length === 1 ? 'image' : 'images';
    console.log(colors.muted(`Processing ${length} ${imageText}...`));
    console.log('');
};

export const showSuccess = (file, sizeKB) => {
    line();
    console.log(colors.success(`${symbols.success} Completed successfully`));
    console.log('');
    console.log('Output:');
    console.log(`${symbols.bullet} ${colors.bold(file)} ${colors.muted(symbols.arrow)} ${colors.primary(Math.round(sizeKB) + ' KB')}`);
    line();
};

export const showMultipleSuccess = (files) => {
    line();
    console.log(colors.success(`${symbols.success} Completed successfully`));
    console.log('');
    console.log(`Output files (${files.length}):`);

    for (const file of files) {
        console.log(`${symbols.bullet} ${colors.bold(file.output)} ${colors.muted(symbols.arrow)} ${colors.primary(Math.round(file.finalSizeKB) + ' KB')}`);
    }

    console.log('');
    line();
};

export const showGeneralInfo = () => {
    banner();

    section('Overview');
    console.log('CLI tool for optimizing image file sizes while maintaining quality.');
    console.log('');

    section('Parameters');

    console.log(colors.bold('  -i') + colors.dim(' <file | folder | all>'));
    console.log('     Single image file');
    console.log('     Folder containing images');
    console.log('     "all" for current directory');
    console.log('');

    console.log(colors.bold('  -q') + colors.dim(' <1-100>'));
    console.log('     Initial compression quality');
    console.log('     Higher values preserve more quality');
    console.log('');

    console.log(colors.bold('  -s') + colors.dim(' <size>'));
    console.log('     Maximum target size in KB');
    console.log('     Example: 1000 = 1 MB');
    console.log('');

    console.log(colors.bold('  -format') + colors.dim(' <jpg|jpeg|png|webp|avif>'));
    console.log('     Convert to different format (optional)');
    console.log('');

    console.log(colors.bold('  -overwrite'));
    console.log('     Replace original file');
    console.log('     Default: creates "-reduced" suffix');
    console.log('');

    section('Supported Formats');
    console.log('  jpg, jpeg, png, webp, avif');
    console.log('');

    section('Examples');

    console.log(colors.dim('  Optimize single image:'));
    console.log('    img-reducer-tool -i photo.png -q 80 -s 800');
    console.log('');

    console.log(colors.dim('  Convert format:'));
    console.log('    img-reducer-tool -i photo.png -q 80 -s 500 -format webp');
    console.log('');

    console.log(colors.dim('  Process folder:'));
    console.log('    img-reducer-tool -i ./images -q 70 -s 600');
    console.log('');

    console.log(colors.dim('  Process all images:'));
    console.log('    img-reducer-tool -i all -q 75 -s 700');
    console.log('');

    console.log(colors.dim('  Overwrite original:'));
    console.log('    img-reducer-tool -i photo.jpg -q 70 -s 500 -overwrite');
    console.log('');

    section('Notes');
    console.log(`  ${symbols.bullet} Minimum quality value is 1`);
    console.log(`  ${symbols.bullet} Closest possible size will be used if target cannot be met`);
    console.log(`  ${symbols.bullet} Files with "-reduced" suffix are skipped`);
    console.log(`  ${symbols.bullet} Overwrite mode removes the original file`);
    line();
};