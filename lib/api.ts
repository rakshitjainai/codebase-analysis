const API_URL = "https://certopus-tools.onrender.com";

export async function removeBackground(file: File): Promise<Blob> {
  console.log("Attempting to remove background for file:", file.name);

  const formData = new FormData();
  formData.append("file", file);

  try {
    console.log("Sending request to:", `${API_URL}/remove-background`);
    const response = await fetch(`${API_URL}/remove-background`, {
      method: "POST",
      body: formData,
    });

    console.log("Response status:", response.status);
    console.log(
      "Response headers:",
      Object.fromEntries(response.headers.entries())
    );

    if (!response.ok) {
      const contentType = response.headers.get("content-type");
      console.log("Response content type:", contentType);

      if (contentType && contentType.indexOf("application/json") !== -1) {
        const errorData = await response.json();
        console.error("Error data:", errorData);
        throw new Error(
          errorData.detail || "An error occurred while removing the background"
        );
      } else {
        const errorText = await response.text();
        console.error("Server responded with non-JSON content:", errorText);
        throw new Error(
          "The server responded with an unexpected content type. Please try again later."
        );
      }
    }

    const blob = await response.blob();
    console.log("Successfully removed background, blob size:", blob.size);
    return blob;
  } catch (error) {
    console.error("Error in removeBackground:", error);
    throw error;
  }
}
