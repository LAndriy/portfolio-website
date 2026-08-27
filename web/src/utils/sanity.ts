import { sanityClient } from 'sanity:client';
import imageUrlBuilder from '@sanity/image-url';

const builder = imageUrlBuilder(sanityClient);

export function urlFor(source) {
  return builder.image(source);
}

export function urlForFile(source) {
  if (!source || !source.asset) return null;
  // For Sanity file assets, we need to construct the URL differently
  const assetId = source.asset._ref || source.asset._id;
  if (!assetId) return null;
  
  // Sanity file URLs follow this pattern:
  // https://cdn.sanity.io/files/{projectId}/{dataset}/{fileId}-{extension}
  const projectId = sanityClient.config().projectId;
  const dataset = sanityClient.config().dataset;
  
  // The asset reference format is: file-{fileId}-{extension}
  // e.g., file-b1244f79eb0f13a0346b5ebd93571088921d6358-mp4
  const parts = assetId.split('-');
  const extension = parts.pop(); // Get the last part (extension)
  const fileId = parts.slice(1).join('-'); // Join everything except "file-" prefix
  
  return `https://cdn.sanity.io/files/${projectId}/${dataset}/${fileId}.${extension}`;
}
