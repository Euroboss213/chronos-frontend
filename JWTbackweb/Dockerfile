# JWTbackweb/Dockerfile - PHP-FPM image for Laravel 12 (PHP 8.2)
FROM php:8.2-fpm-alpine

# --- system dependencies ---
RUN apk update && apk add --no-cache \
    bash \
    git \
    curl \
    icu-dev \
    libzip-dev \
    oniguruma-dev \
    zlib-dev \
    autoconf \
    g++ \
    make \
    unzip \
    sqlite-dev \
    sqlite-libs \
    $PHPIZE_DEPS \
  && rm -rf /var/cache/apk/*

# --- php extensions ---
RUN docker-php-ext-install pdo pdo_mysql pdo_sqlite mbstring intl zip opcache \
    && pecl install redis \
    && docker-php-ext-enable redis

# --- enable opcache with recommended settings ---
RUN echo "opcache.enable=1" >> /usr/local/etc/php/conf.d/opcache.ini \
    && echo "opcache.memory_consumption=256" >> /usr/local/etc/php/conf.d/opcache.ini \
    && echo "opcache.interned_strings_buffer=16" >> /usr/local/etc/php/conf.d/opcache.ini \
    && echo "opcache.max_accelerated_files=10000" >> /usr/local/etc/php/conf.d/opcache.ini \
    && echo "opcache.revalidate_freq=2" >> /usr/local/etc/php/conf.d/opcache.ini \
    && echo "opcache.validate_timestamps=1" >> /usr/local/etc/php/conf.d/opcache.ini

# --- install composer ---
COPY --from=composer:2.8 /usr/bin/composer /usr/bin/composer

# --- create non-root user ---
RUN addgroup -g 1000 www && adduser -u 1000 -G www -s /bin/sh -D www

WORKDIR /var/www

# copy composer files first to leverage build cache
COPY composer.json composer.lock ./

# install composer deps (prefer-dist, no-dev for production)
RUN composer install --no-interaction --prefer-dist --optimize-autoloader --no-dev || true

# copy app
COPY . .

# set permissions for Laravel
RUN chown -R www:www /var/www/storage /var/www/bootstrap/cache \
  && chmod -R 775 /var/www/storage /var/www/bootstrap/cache || true

# --- copy custom PHP-FPM config for concurrency tuning ---
COPY docker/php-fpm.d/www.conf /usr/local/etc/php-fpm.d/www.conf

# expose php-fpm port
EXPOSE 9000

USER www
CMD ["php-fpm"]
