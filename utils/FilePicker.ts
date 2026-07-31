import * as DocumentPicker from "expo-document-picker";

type SelectedFileDetails = {
  type: string | undefined;
  name: string | undefined;
  size: number | undefined;
};

const PickFile = async (): Promise<SelectedFileDetails | undefined> => {
  const result = await DocumentPicker.getDocumentAsync({
    copyToCacheDirectory: true,
  });

  if (result.canceled || !result.assets || result.assets.length === 0) {
    return undefined;
  }

  const asset = result.assets[0];

  return {
    type: asset.mimeType,
    name: asset.name,
    size: asset.size,
  };
};

export {
  PickFile,
  SelectedFileDetails,
};