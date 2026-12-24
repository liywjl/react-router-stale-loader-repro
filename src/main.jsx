import { createRoot } from 'react-dom/client';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { fetchName, updateName, wait } from './api';
import { Layout } from './layout';
import { RegularPage } from './regular-page';

async function saveName({ request }) {
  const form = await request.formData();
  await updateName(form.get('name'));

  return null;
}

async function loadCodeSplitPage() {
  await wait(1000);

  return import('./code-split-page');
}

const router = createBrowserRouter([
  {
    id: 'layout',
    path: '/',
    Component: Layout,
    HydrateFallback: () => null,
    loader: fetchName,
    action: saveName,
    children: [
      { path: 'code-split', lazy: loadCodeSplitPage },
      { path: 'regular', loader: () => wait(1000), Component: RegularPage },
    ],
  },
]);

router.subscribe(({ location, navigation, loaderData }) => {
  console.log(location.pathname, navigation.state, loaderData.layout);
});

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />,
);
