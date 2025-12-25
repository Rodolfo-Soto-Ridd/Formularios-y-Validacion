function useFormState() {
  const [state, setState] = useState(FORM_STATES.IDLE);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async (submitFn) => {
    setState(FORM_STATES.SUBMITTING);
    setIsSubmitting(true);

    try {
      await submitFn();
      setState(FORM_STATES.SUCCESS);
      setErrors({});
    } catch (error) {
      setState(FORM_STATES.ERROR);
      setErrors(error.response?.data?.errors || { general: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return { state, errors, isSubmitting, submit };
}