export const ACTIONS = {
  UPDATE_FIELD: 'UPDATE_FIELD',
  NEXT_STEP: 'NEXT_STEP',
  PREVIOUS_STEP: 'PREVIOUS_STEP',
  SUBMIT_FORM: 'SUBMIT_FORM',
  RESET_FORM: 'RESET_FORM'
};

export interface State {
  formData: {
    name: string;
    email: string;
    username: string;
    password: string;
  };
  currentStep: number;
  isSubmitted: boolean;
}

export const initialState: State = {
  formData: {
    name: '',
    email: '',
    username: '',
    password: ''
  },
  currentStep: 1,
  isSubmitted: false
};

export type Action =
  | { type: 'UPDATE_FIELD'; field: string; value: string }
  | { type: 'NEXT_STEP' }
  | { type: 'PREVIOUS_STEP' }
  | { type: 'SUBMIT_FORM' }
  | { type: 'RESET_FORM' };

export function formReducer(state: State, action: Action): State {
  switch (action.type) {
    case ACTIONS.UPDATE_FIELD:
      return {
        ...state,
        formData: {
          ...state.formData,
          [action.field]: action.value
        }
      };
    case ACTIONS.NEXT_STEP:
      return { ...state, currentStep: state.currentStep + 1 };
    case ACTIONS.PREVIOUS_STEP:
      return { ...state, currentStep: state.currentStep - 1 };
    case ACTIONS.SUBMIT_FORM:
      return { ...state, isSubmitted: true };
    case ACTIONS.RESET_FORM:
      return initialState;
    default:
      return state;
  }
}
