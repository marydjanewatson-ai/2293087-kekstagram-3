import { getPhotos } from './modules/data.js';
import { renderThumbnails } from './thumbnail.js';
import { setPicturesListener } from './pictures-listener.js';

const photos = getPhotos();
renderThumbnails(photos);
setPicturesListener(photos);
