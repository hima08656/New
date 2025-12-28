import React, { useReducer } from 'react';
import { formReducer, initialState, ACTIONS } from '../reducer/formReducer';

const MultiStepForm: React.FC = () => {
  const [state, dispatch] = useReducer(formReducer, initialState);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({
      type: ACTIONS.UPDATE_FIELD,
      field: e.target.name,
      value: e.target.value
    });
  };

  const { formData, currentStep, isSubmitted } = state;

  if (isSubmitted) {
    return (
      <div>
        <h2>🎉 Registration Successful!</h2>
        <pre>{JSON.stringify(formData, null, 2)}</pre>
        <button onClick={() => dispatch({ type: ACTIONS.RESET_FORM })}>
          Reset Form
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2>Step {currentStep} of 3</h2>

      {currentStep === 1 && (
        <div>
          <label>
            Name:
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
          </label>
          <br />
          <label>
            Email:
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </label>
        </div>
      )}

      {currentStep === 2 && (
        <div>
          <label>
            Username:
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
            />
          </label>
          <br />
          <label>
            Password:
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
            />
          </label>
        </div>
      )}

      {currentStep === 3 && (
        <div>
          <h3>Review Your Details</h3>
          <p><strong>Name:</strong> {formData.name}</p>
          <p><strong>Email:</strong> {formData.email}</p>
          <p><strong>Username:</strong> {formData.username}</p>
          <p><strong>Password:</strong> {formData.password}</p>
          <button onClick={() => dispatch({ type: ACTIONS.SUBMIT_FORM })}>
            Submit
          </button>
        </div>
      )}

      <div style={{ marginTop: '1rem' }}>
        {currentStep > 1 && (
          <button onClick={() => dispatch({ type: ACTIONS.PREVIOUS_STEP })}>
            Previous
          </button>
        )}
        {currentStep < 3 && (
          <button onClick={() => dispatch({ type: ACTIONS.NEXT_STEP })}>
            Next
          </button>
        )}
      </div>
    </div>
  );
};

export default MultiStepForm;
