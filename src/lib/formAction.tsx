import { JSX, createSignal } from "solid-js";

export interface FormActionState<T> {
  readonly pending: boolean;
  readonly result: T | undefined;
  readonly error: any;
}

/**
 * Runs `fn` with a form's data when it is submitted, tracking whether it is
 * pending and what it returned or threw. Every faucet form only calls the
 * faucet API from the browser, so there is no server-side action to route to.
 */
export function createFormAction<T>(fn: (formData: FormData) => Promise<T>) {
  const [pending, setPending] = createSignal(false);
  const [result, setResult] = createSignal<T>();
  const [error, setError] = createSignal<any>();

  const state: FormActionState<T> = {
    get pending() {
      return pending();
    },
    get result() {
      return result();
    },
    get error() {
      return error();
    },
  };

  function Form(props: Omit<JSX.FormHTMLAttributes<HTMLFormElement>, "onSubmit">) {
    const submit = async (e: SubmitEvent & { currentTarget: HTMLFormElement }) => {
      e.preventDefault();
      if (pending()) return;
      const formData = new FormData(e.currentTarget);
      setPending(true);
      setError(undefined);
      try {
        const value = await fn(formData);
        setResult(() => value);
      } catch (err) {
        setError(() => err);
      } finally {
        setPending(false);
      }
    };
    return <form {...props} onSubmit={submit} />;
  }

  return [state, { Form }] as const;
}
