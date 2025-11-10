# Sử dụng node image làm base
FROM node:18

# Đặt thư mục làm việc
WORKDIR /app

# Sao chép package.json và yarn.lock (hoặc package-lock.json)
COPY package.json yarn.lock ./

# Cài đặt các dependencies
RUN yarn install

# Sao chép toàn bộ mã nguồn vào container
COPY . .

# Build ứng dụng React (nếu cần)
RUN yarn build

# Mở cổng 3000
EXPOSE 3000

# Chạy ứng dụng React bằng lệnh dev
CMD ["yarn", "dev"]