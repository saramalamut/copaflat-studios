'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

interface CardProps {
  title: string;
  subtitle?: string;
  description: string;
  image?: string;
  href?: string;
  badge?: string;
  badgeColor?: 'green' | 'yellow' | 'blue' | 'red';
  action?: {
    label: string;
    href: string;
  };
}

const badgeColors = {
  green: 'bg-green-100 text-green-800',
  yellow: 'bg-yellow-100 text-yellow-800',
  blue: 'bg-blue-100 text-blue-800',
  red: 'bg-red-100 text-red-800',
};

export default function Card({
  title,
  subtitle,
  description,
  image,
  href,
  badge,
  badgeColor = 'blue',
  action,
}: CardProps) {
  const [imageError, setImageError] = useState(false);
  const CardWrapper = href ? Link : 'div';
  const wrapperProps = href ? { href } : {};

  return (
    <CardWrapper
      {...(wrapperProps as any)}
      className={`group bg-white rounded-xl shadow-sm overflow-hidden transition-all duration-300 ${
        href ? 'hover:shadow-lg hover:-translate-y-1 cursor-pointer' : ''
      }`}
    >
      {/* Image */}
      {image && (
        <div className="relative h-48 bg-neutral-200 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10" />
          {!imageError && (
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              onError={() => setImageError(true)}
            />
          )}
          {/* Placeholder when no image or error */}
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-accent/20 to-accent-dark/30">
            <span className="text-4xl font-serif font-bold text-accent/50">
              {title.charAt(0)}
            </span>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="p-6">
        {/* Badge */}
        {badge && (
          <span
            className={`inline-block px-2 py-1 text-xs font-medium rounded-full mb-3 ${badgeColors[badgeColor]}`}
          >
            {badge}
          </span>
        )}

        {/* Title */}
        <h3 className="text-lg font-serif font-bold text-neutral-900 mb-1 group-hover:text-accent transition-colors">
          {title}
        </h3>

        {/* Subtitle */}
        {subtitle && (
          <p className="text-sm text-accent font-medium mb-2">{subtitle}</p>
        )}

        {/* Description */}
        <p className="text-sm text-neutral-600 line-clamp-3">{description}</p>

        {/* Action */}
        {action && (
          <div className="mt-4">
            <Link
              href={action.href}
              className="inline-flex items-center text-sm font-medium text-accent hover:text-accent-dark transition-colors"
            >
              {action.label}
              <svg
                className="ml-1 h-4 w-4"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </CardWrapper>
  );
}
