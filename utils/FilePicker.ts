import * as DocumentPicker from "expo-document-picker";

type SelectedFileDetails = {
  type: string | "";
  name: string | "";
  size: number | 0;
  uri:  string | "";
};

const PickFile = async (): Promise<SelectedFileDetails> => {
  const result = await DocumentPicker.getDocumentAsync({
    copyToCacheDirectory: true,
  });

  if (result.canceled || !result.assets || result.assets.length === 0) {
    return {
      type: "",
      name: "",
      size: 0,
      uri: "",
    };
  }

  const asset = result.assets[0];

  return {
    type: asset.mimeType ? asset.mimeType : "",
    name: asset.name,
    size: asset.size ? asset.size : 0,
    uri: asset.uri
  };
};

export {
  PickFile,
  SelectedFileDetails,
};