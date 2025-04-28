
# 步骤1 安装依赖和打包

# node lts
FROM node:lts-alpine as build

# 设置容器内的目录
WORKDIR /app/eagle
# 项目文件拷贝到容器 /app/eagle 下
COPY . .

# 环境(测试环境uat,生产环境production)
ARG VITE_APP_ENV
# 服务端口号
ARG VITE_PORT
# 接口地址
ARG VITE_BASE_API
# 是否打印console
ARG VITE_DROP_CONSOLE
# 静态资源地址(上传过的图片，excel等资源地址)
ARG VITE_AWS_BASE_URL

RUN echo "VITE_PLATFORM=$VITE_PLATFORM" > .env && \ 
  echo "VITE_APP_ENV=$VITE_APP_ENV" >> .env && \
  echo "VITE_PORT=$VITE_PORT" >> .env && \
  echo "VITE_BASE_API=$VITE_BASE_API" >> .env && \
  echo "VITE_DROP_CONSOLE=$VITE_DROP_CONSOLE" >> .env && \
  echo "VITE_AWS_BASE_URL=$VITE_AWS_BASE_URL" >> .env


# 安装最新版本的sdk包
# 下载依赖包，并构建打包文件
RUN if [ "$VITE_APP_ENV" = "production" ]; then \
  # 生产环境安装正式sdk包
  yarn add @fenix/sdk; \
  # Add custom build steps here \
  else \
  # 测试环境安装sdk beta包
  yarn add @fenix/sdk@beta; \
  # Add default build steps here \
  fi

RUN yarn build


FROM nginx:1.23.1-alpine
# 接口地址
ARG VITE_PORT
RUN mkdir -p /usr/share/nginx/html/eagle
COPY --from=build /app/eagle/eagle-nginx.conf /etc/nginx/conf.d/eagle.conf
# 动态修改nginx端口号
RUN sed -i "s/\(listen[[:space:]]\+\)[0-9]\+/\1$VITE_PORT/" /etc/nginx/conf.d/eagle.conf
COPY --from=build /app/eagle/dist /usr/share/nginx/html/eagle


