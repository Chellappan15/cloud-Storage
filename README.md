# Cloud Storage

Cloud Storage is an Expo app for uploading, browsing, downloading, and deleting personal files. The Go API authenticates each request, MySQL indexes file metadata by owner, and Firebase Storage holds the file contents.

- Pick a file from your device and upload up to 10 MiB.
- Download files through links that expire after five minutes.
- Delete your own files from the dashboard.

[Go API repository](https://github.com/Chellappan15/Cloud-storage-Backend-application)

## Run locally

1. Start the Go API using the [backend setup guide](https://github.com/Chellappan15/Cloud-storage-Backend-application#run-locally).
2. In this repository, install dependencies with `npm ci`.
3. Start Expo with `npm start`. For the local browser, run `npm run web -- --port 8081` and use `http://localhost:8081`.

The app defaults to `http://localhost:8085` on web and the iOS simulator, and `http://10.0.2.2:8085` on the Android Studio emulator. To override it, copy `.env.example` to `.env.local` and set `EXPO_PUBLIC_CLOUD_STORAGE_API_URL`. On a physical device, use the API machine's LAN address and connect both devices to the same network. For a browser, set the backend's `WEB_ORIGIN` to the exact URL serving the Expo app.

## Try the file workflow

Create an account, upload a small text file, and open its menu to download it. Compare the downloaded file to the original. Delete the file from the same menu and check that it disappears. For a cross-account check, follow the [backend API examples](https://github.com/Chellappan15/Cloud-storage-Backend-application#verify-file-ownership).

## Check the client

```sh
npx tsc --noEmit
```

The dashboard lists folder records. Browsing files inside folders and accepting shared files are outside the current client workflow.
