import {renderVideo} from '@revideo/renderer';
await renderVideo({
  projectFile: './src/project.ts',
  settings: {
    outFile: 'test.mp4', outDir: './out', logProgress: true,
    dimensions: [2560, 1440],
    puppeteer: {executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox']},
    ffmpeg: {ffmpegPath: '/usr/bin/ffmpeg'} as any,
  },
});
