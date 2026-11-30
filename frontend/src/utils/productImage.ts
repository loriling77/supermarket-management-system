export async function encodeProductImage(file: File): Promise<string> {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
        throw new Error("Choose a JPG, PNG or WebP image.");
    }
    if (file.size > 10 * 1024 * 1024) {
        throw new Error("Choose a product image smaller than 10 MB.");
    }
    const bitmap = await createImageBitmap(file).catch(() => {
        throw new Error("This image could not be opened. Choose another photo.");
    });
    try {
        const scale = Math.min(1, 960 / Math.max(bitmap.width, bitmap.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(bitmap.width * scale));
        canvas.height = Math.max(1, Math.round(bitmap.height * scale));
        const context = canvas.getContext("2d");
        if (!context) throw new Error("Unable to prepare the product image.");
        context.fillStyle = "white";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        return canvas.toDataURL("image/jpeg", 0.82).split(",")[1];
    } finally {
        bitmap.close();
    }
}
