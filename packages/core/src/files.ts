export const isPolishFile = (file: string): boolean => /\.pltsx?$/i.test(file.split('?')[0]!);
export const isPolishJsx = (file: string): boolean => /\.pltsx$/i.test(file.split('?')[0]!);
