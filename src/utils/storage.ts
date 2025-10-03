import RNFS from "react-native-fs";

const VIDEO_FOLDER = `${RNFS.ExternalStorageDirectoryPath}/MyCameraApp`;

export const ensureVideoFolder = async () => {
  const exists = await RNFS.exists(VIDEO_FOLDER);
  if (!exists) await RNFS.mkdir(VIDEO_FOLDER);
};

export const autoDeleteOldVideos = async (days: number) => {
  const files = await RNFS.readDir(VIDEO_FOLDER);
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;

  for (const file of files) {
    if (file.mtime && file.mtime.getTime() < cutoff) {
      await RNFS.unlink(file.path);
    }
  }
};
