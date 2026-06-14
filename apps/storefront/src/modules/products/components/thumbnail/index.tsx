import { Container, clx } from "@modules/common/components/ui"
import Image from "next/image"
import React from "react"

type ThumbnailProps = {
  thumbnail?: string | null
  images?: { url?: string }[] | null
  size?: "small" | "medium" | "large" | "full" | "square"
  isFeatured?: boolean
  className?: string
  "data-testid"?: string
}

const Thumbnail: React.FC<ThumbnailProps> = ({
  thumbnail,
  images,
  size = "small",
  isFeatured,
  className,
  "data-testid": dataTestid,
}) => {
  const initialImage = thumbnail || images?.[0]?.url
  return (
    <Container
      className={clx(
        "relative w-full overflow-hidden p-4 bg-ui-bg-subtle shadow-elevation-card-rest rounded-large group-hover:shadow-elevation-card-hover transition-shadow ease-in-out duration-150",
        className,
        {
          "aspect-[11/14]": isFeatured,
          "aspect-[9/16]": !isFeatured && size !== "square",
          "aspect-[1/1]": size === "square",
          "w-[180px]": size === "small",
          "w-[290px]": size === "medium",
          "w-[440px]": size === "large",
          "w-full": size === "full",
        }
      )}
      data-testid={dataTestid}
    >
      <ImageOrPlaceholder image={initialImage} size={size} />
    </Container>
  )
}

const ImageOrPlaceholder = ({
  image,
  size,
}: Pick<ThumbnailProps, "size"> & { image?: string }) => {
  return image ? (
    <Image
      src={image}
      alt="Thumbnail"
      className="absolute inset-0 object-cover object-center"
      draggable={false}
      quality={50}
      sizes="(max-width: 576px) 280px, (max-width: 768px) 360px, (max-width: 992px) 480px, 800px"
      fill
    />
  ) : (
    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-desibox-cream to-[#E7EECF]">
      <svg width="40%" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-80">
        <path d="M14 30 L36 22 L58 30 L58 54 L36 62 L14 54 Z" fill="#FFFFFF" stroke="#27500A" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M14 30 L36 38 L58 30" stroke="#27500A" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M36 38 L36 62" stroke="#27500A" strokeWidth="2.5" />
        <path d="M36 22 C36 16 36 12 36 9" stroke="#3B6D11" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M36 16 C30 16 26 12 26 8 C32 8 36 11 36 16 Z" fill="#3B6D11" />
        <path d="M36 17 C42 17 46 13 46 9 C40 9 36 12 36 17 Z" fill="#E3A81C" />
      </svg>
    </div>
  )
}

export default Thumbnail
