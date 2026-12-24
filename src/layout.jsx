import {
  Outlet,
  useFetcher,
  useLoaderData,
  useNavigate,
  useNavigation,
} from 'react-router';
import { getSavedName } from './api';

export function Layout() {
  const nameOnScreen = useLoaderData();
  const navigation = useNavigation();
  const navigate = useNavigate();
  const fetcher = useFetcher();

  function saveAndOpen(path) {
    fetcher.submit({ name: 'new name' }, { method: 'post', action: '/' });
    navigate(path);
  }

  return (
    <>
      <p>
        <button onClick={() => saveAndOpen('/code-split')}>
          Save and open the code-split page
        </button>
      </p>
      <p>
        <button onClick={() => saveAndOpen('/regular')}>
          Save and open the regular page
        </button>
      </p>
      <p>
        <a href="/">Start over</a>
      </p>

      <ul>
        <li>Name on screen (loader data): {nameOnScreen}</li>
        <li>Name saved on the server: {getSavedName()}</li>
        <li>Navigation: {navigation.state}</li>
        <li>Fetcher: {fetcher.state}</li>
      </ul>

      <Outlet />
    </>
  );
}
