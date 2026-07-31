// Matches your Go struct: UserFilesDetails
export interface UserFilesDetails {
  id:            number;
  uploaded_date: string;
  file_name:     string;
  file_location: string;
  file_type:     string;
  file_size:     string;
}

// Matches your Go struct: UserFolderDetails
export interface UserFolderDetails {
  id:         number;
  folderName: string;
}

// Wrapper for files + folders
export interface FilesAndFolders {
  files:   UserFilesDetails[];
  folders: UserFolderDetails[];
}