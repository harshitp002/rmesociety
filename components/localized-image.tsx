"use client";

import Image, { type ImageProps } from "next/image";
import type { ImgHTMLAttributes } from "react";
import { useLocale } from "@/components/locale-provider";

export function LocalizedImage(props: ImageProps) {
  const { t } = useLocale();
  return <Image {...props} alt={t(props.alt)} />;
}

export function LocalizedImg({
  alt = "",
  ...props
}: ImgHTMLAttributes<HTMLImageElement>) {
  const { t } = useLocale();
  return <img {...props} alt={t(alt)} />;
}
