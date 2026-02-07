# Gunakan Node.js versi 18
FROM node:18

# Tentukan folder kerja di dalam Docker
WORKDIR /app

# Salin daftar library
COPY package*.json ./

# Install library di dalam Docker
RUN npm install

# Salin semua kode frontend ke dalam Docker
COPY . .

# Beri tahu Docker bahwa web jalan di port 5173
EXPOSE 5173

# Jalankan server development Vite agar bisa diakses dari luar
CMD ["npm", "run", "dev", "--", "--host"]