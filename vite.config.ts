import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { vitePlugin as apimockPlugin } from "@forsakringskassan/apimock-express";
import userMock from "./tests/mock/user.mts";
import postMock from "./tests/mock/user-post.mts";

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(),
    apimockPlugin([userMock, postMock]),
  ],
})
