type PresetSetting = { default: string; enum: readonly string[] };

const properties: Record<string, PresetSetting> = require('../../package.json').contributes.configuration.properties;

export const markdownAppearancePresets = {
    previewBoldTextColor: properties['xlsxViewer.md.previewBoldTextColor'],
    markBackgroundColor: properties['xlsxViewer.md.markBackgroundColor'],
    headingColor: properties['xlsxViewer.md.headingColor']
};

export type MarkdownAppearanceColorKey = keyof typeof markdownAppearancePresets;

export const markdownAppearanceColorKeys = Object.keys(markdownAppearancePresets) as MarkdownAppearanceColorKey[];

export function isMarkdownAppearanceColorKey(key: string): key is MarkdownAppearanceColorKey {
    return Object.prototype.hasOwnProperty.call(markdownAppearancePresets, key);
}

export function normalizeMarkdownAppearanceColor(key: MarkdownAppearanceColorKey, value: unknown): string | undefined {
    const color = typeof value === 'string' ? value.trim().toUpperCase() : '';
    return markdownAppearancePresets[key].enum.includes(color) ? color : undefined;
}

export function resolveMarkdownAppearanceColor(key: MarkdownAppearanceColorKey, value: unknown): string {
    if (key === 'markBackgroundColor' && typeof value === 'string' && value.trim().toUpperCase() === '#B191FF') {
        return '#7C3FA0';
    }
    return normalizeMarkdownAppearanceColor(key, value) ?? markdownAppearancePresets[key].default;
}
