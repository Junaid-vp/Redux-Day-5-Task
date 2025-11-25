import {
  FETCH_USER_FAILURE,
  FETCH_USER_SUCCES,
  FETCH_USER_START,
} from "../Actions/UserAction";

const IntialValueUser = {
  loading: false,
  users: [],
  error: "",
};

const UserReducer = (state = IntialValueUser, action) => {
  switch (action.type) {
    case FETCH_USER_START:
      return {
        ...state,
        loading: true,
      };
    case FETCH_USER_SUCCES:
      return {
        ...state,
        loading: false,
        users: action.payload,
        error:""
      };
    case FETCH_USER_SUCCES:
      return {
        ...state,
        loading: false,
        users: [],
        error: action.payload,
      };

    default: return state
  }
};

export default UserReducer


