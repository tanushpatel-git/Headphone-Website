import { useEffect, useState } from "react";

export const useImagePreloader = (frameCount) => {
    const [images, setImages] = useState([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);

    useEffect(() => {
        let loadedCount = 0;
        const imgs = [];

        const loadImages = async () => {
            for (let i = 1; i <= frameCount; i++) {
                const img = new Image();
                // Format the index to be 3 digits (001, 002, etc.)
                const formattedIndex = i.toString().padStart(3, "0");
                img.src = `/images/ezgif-frame-${formattedIndex}.jpg`;

                img.onload = () => {
                    loadedCount++;
                    if (loadedCount === frameCount) {
                        setImagesLoaded(true);
                    }
                };

                imgs.push(img);
            }
            setImages(imgs);
        };

        loadImages();
    }, [frameCount]);

    return { images, imagesLoaded };
};
