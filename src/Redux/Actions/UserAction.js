import axios from "axios";

export const FETCH_USER_START = "FETCH-USER-START";

export const  FETCH_USER_SUCCES = "FETCH-USER-SUCCES";

export const  FETCH_USER_FAILURE = "FETCH-USER-FAILURE";

const FetchUserStart = () => {
  return {
    type: FETCH_USER_START,
  };
};

const FetchUserSuccess = (users) => {
  return {
    type: FETCH_USER_SUCCES,
    payload: users,
  };
};
const FetchUserFailure = (error) => {
  return {
    type: FETCH_USER_FAILURE,
    payload: error,
  };
};

export const FetchUser = () => {
  return async function (dispatch) {
    dispatch(FetchUserStart());
    try {
      const user = await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      );

      dispatch(FetchUserSuccess(user.data));
    } catch (error) {
      dispatch(FetchUserFailure(error.message));
    }
  };
};
