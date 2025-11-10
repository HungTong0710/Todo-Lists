# Bắt đầu từ hình ảnh Python chính thức
FROM python:3.9

# Cài đặt các phụ thuộc cần thiết cho FastAPI và Uvicorn
RUN pip install --upgrade pip
RUN pip install fastapi uvicorn pymongo beanie

# Tạo thư mục cho ứng dụng
WORKDIR /app

# Sao chép mã nguồn vào thư mục container
COPY . /app

# Cài đặt các phụ thuộc từ requirements.txt
RUN pip install -r requirements.txt

# Mở cổng mà FastAPI sẽ chạy
EXPOSE 8000

# Chạy ứng dụng FastAPI
CMD ["uvicorn", "TodoApp.main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]