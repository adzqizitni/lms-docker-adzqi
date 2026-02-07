# Gunakan Node.js versi 18
FROM node:18

# Tentukan folder kerja di dalam Docker
WORKDIR /app

# Salin daftar library ke dalam Docker
COPY package*.json ./

# Install library di dalam Docker
RUN npm install

# Salin semua kode backend ke dalam Docker
COPY . .

# Buka akses untuk Port 5000
EXPOSE 5000

# Perintah untuk menyalakan server
CMD ["node", "app.js"]