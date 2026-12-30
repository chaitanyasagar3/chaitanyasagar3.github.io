import { render } from '@testing-library/react';
import App from './App';

// Images below the first screen should wait until the visitor gets near them,
// and need a width and height so the page does not jump when they arrive.
test.each([
  ['project card', '.proj-imgbx img', 10],
  ['contact', '.contact img', 1],
  ['footer logo', '.footer img[alt="Logo"]', 1],
])('%s images are lazy-loaded with a reserved size', (_name, selector, count) => {
  const { container } = render(<App />);
  const images = [...container.querySelectorAll(selector)];

  expect(images).toHaveLength(count);
  images.forEach((img) => {
    expect(img).toHaveAttribute('loading', 'lazy');
    expect(Number(img.getAttribute('width'))).toBeGreaterThan(0);
    expect(Number(img.getAttribute('height'))).toBeGreaterThan(0);
  });
});
