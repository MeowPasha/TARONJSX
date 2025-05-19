import styles from './Image.module.css';

const host = import.meta.env.VITE_API_URL

const imageWidth = 400;
const imageHeight = 400;
const alternativeImageUrl = host + '/images/noImageAvailable.png';
const alternativeImageAlt = 'No image present';

type ImageProps = {
    url?: string;
    alt?: string;
};

export function Image({ url, alt }: ImageProps) {
    const src = url ? url : alternativeImageUrl;
    const altText = alt ? alt : alternativeImageAlt;

    return <img className={styles.image} src={src} alt={altText} width={imageWidth} height={imageHeight} />;
}
