import * as DocumentPicker from "expo-document-picker";

type SelectedFileDetails = {
  type: string | "";
  name: string | "";
  size: number | 0;
  uri:  string | "";
  webFile?: File;
};

const PickFile = async (): Promise<SelectedFileDetails | null> => {
  const result = await DocumentPicker.getDocumentAsync({
    copyToCacheDirectory: true,
    base64: false,
  });

  if (result.canceled || !result.assets || result.assets.length === 0) {
    return null;
  }

  const asset = result.assets[0];

  return {
    type: asset.mimeType ? asset.mimeType : "",
    name: asset.name,
    size: asset.size ? asset.size : 0,
    uri: asset.uri,
    webFile: asset.file,
  };
};

export {
  PickFile,
  SelectedFileDetails,
};
