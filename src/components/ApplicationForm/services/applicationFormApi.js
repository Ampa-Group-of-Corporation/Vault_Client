import {
  createDynamicResource,
  deleteDynamicResource,
  fetchDynamicResource,
  updateDynamicResource,
} from "../../../redux/resourceSlice";

export const applicationFormApi = {
  fetch: (dispatch, resourceType, params = {}) =>
    dispatch(
      fetchDynamicResource({
        resourceType,
        params,
      }),
    ).unwrap(),

  create: (dispatch, resourceType, data, params = {}) =>
    dispatch(
      createDynamicResource({
        resourceType,
        data,
        params,
      }),
    ).unwrap(),

  update: (dispatch, resourceType, data, params = {}) =>
    dispatch(
      updateDynamicResource({
        resourceType,
        data,
        params,
      }),
    ).unwrap(),

  remove: (dispatch, resourceType, params = {}) =>
    dispatch(
      deleteDynamicResource({
        resourceType,
        params,
      }),
    ).unwrap(),
};
