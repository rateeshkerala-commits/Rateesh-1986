import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildYouTubeEmbedUrl,
  extractYouTubeVideoId,
  isSafeExternalHttpsUrl,
} from './mediaHelpers';

test('extractYouTubeVideoId parses standard watch, short, live, and youtu.be URLs', () => {
  assert.equal(
    extractYouTubeVideoId('https://www.youtube.com/watch?v=dQw4w9WgXcQ'),
    'dQw4w9WgXcQ'
  );
  assert.equal(extractYouTubeVideoId('https://youtu.be/abcDEF12345?t=12'), 'abcDEF12345');
  assert.equal(
    extractYouTubeVideoId('https://m.youtube.com/shorts/xyz98765432'),
    'xyz98765432'
  );
  assert.equal(
    extractYouTubeVideoId('https://www.youtube.com/live/qweRTY12345'),
    'qweRTY12345'
  );
});

test('extractYouTubeVideoId rejects non-YouTube or malformed IDs', () => {
  assert.equal(extractYouTubeVideoId('javascript:alert(1)'), null);
  assert.equal(extractYouTubeVideoId('https://example.com/watch?v=dQw4w9WgXcQ'), null);
  assert.equal(extractYouTubeVideoId('https://youtube.com/watch?v=short'), null);
});

test('buildYouTubeEmbedUrl uses privacy-enhanced youtube-nocookie domain', () => {
  assert.equal(
    buildYouTubeEmbedUrl('abcDEF12345'),
    'https://www.youtube-nocookie.com/embed/abcDEF12345?rel=0'
  );
});

test('isSafeExternalHttpsUrl enforces https protocol', () => {
  assert.equal(isSafeExternalHttpsUrl(''), true);
  assert.equal(isSafeExternalHttpsUrl('https://www.youtube.com/watch?v=abcDEF12345'), true);
  assert.equal(isSafeExternalHttpsUrl('http://example.com'), false);
  assert.equal(isSafeExternalHttpsUrl('javascript:alert(1)'), false);
});
