import { sanityClient } from 'sanity:client';
import { createImageUrlBuilder } from '@sanity/image-url';

const builder = createImageUrlBuilder(sanityClient);

export function urlFor(source: any) {
  return builder.image(source);
}

export function urlForFile(source: any) {
  if (!source || !source.asset) return null;
  const assetId = source.asset._ref || source.asset._id;
  if (!assetId) return null;
  
  const projectId = sanityClient.config().projectId;
  const dataset = sanityClient.config().dataset;
  
  const parts = assetId.split('-');
  const extension = parts.pop();
  const fileId = parts.slice(1).join('-');
  
  return `https://cdn.sanity.io/files/${projectId}/${dataset}/${fileId}.${extension}`;
}
