import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert } from 'react-native';
import RNFS from 'react-native-fs';

export default function GalleryScreen() {
  const [videos, setVideos] = useState<string[]>([]);

  const loadVideos = async () => {
    const dir = RNFS.DocumentDirectoryPath + '/videos';
    try {
      const files = await RNFS.readDir(dir);
      const videoFiles = files.filter(f => f.isFile()).map(f => f.path);
      setVideos(videoFiles);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadVideos();
  }, []);

  const playVideo = (path: string) => {
    Alert.alert('Video selected', path);
    // You can integrate react-native-video for playback
  };

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <FlatList
        data={videos}
        keyExtractor={item => item}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{ padding: 10, borderBottomWidth: 1, borderColor: '#ccc' }}
            onPress={() => playVideo(item)}
          >
            <Text numberOfLines={1}>{item.split('/').pop()}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text>No videos recorded yet.</Text>}
      />
    </View>
  );
}
