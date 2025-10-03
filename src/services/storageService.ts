import RNFS from 'react-native-fs';

export const deleteOldVideos = async (days: number = 7) => {
  const dir = RNFS.DocumentDirectoryPath + '/videos';
  const files = await RNFS.readDir(dir);
  const now = Date.now();

  for (const file of files) {
    if (file.isFile()) {
      const age = (now - new Date(file.mtime).getTime()) / (1000 * 60 * 60 * 24);
      if (age > days) {
        await RNFS.unlink(file.path);
      }
    }
  }
};
