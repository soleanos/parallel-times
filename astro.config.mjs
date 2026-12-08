// Optional adapter; native compiler is the default tested path.
import {defineConfig} from 'astro/config';
export default defineConfig({output:'static',publicDir:'./dist',outDir:'./dist-astro',site:process.env.SITE_URL||undefined});
