import { useEffect, useMemo, useState, useCallback } from "react";
import Cookies from "universal-cookie";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import Helpers from "../../../utills/Helpers";
import {
  createDynamicResource,
  fetchDynamicResource,
  getResourceCode,
} from "../../../redux/resourceSlice";

const MaximumCount = "Maximum count is 10";

const DEFAULT_SURETY_BLOCK = {
  final_surety_type: "",
  months: "",
  property_type: "",
  type: "",
  document_holder: "",
  registration_no: "",
  registration_date: "",
  document_date: "",
  document_no: "",
  no_of_charges: "",
  no_of_diminution: "",
  personal_surety_type: "",
  employee_type: "",
  no_of_guarantee: "",
  is_salary_slip: "no",
  is_income_tax_paper: "no",
  chit_id: "",
  lot_no: "",
  future_dues: "",
  full_name: "",
  termination_date: "",
  other_settlement: false,
  other_chit_id: "",
  other_full_name: "",
  other_settlement_amt: "",
  remaining_duration: "",
  final_amount: "",
  final_divident: "",
  final_total: "",
  property_holder: "",
  address: "",
  other_surety_type: "",
  property_value: "",
  bank_name: "",
  bank_guarantee_no: "",
  bank_guarantee_amt: "",
  issue_date: "",
  issued_date: "",
  valid_date: "",
  no_of_policy: "",
  prize_amount: "",
  guarantee_amount: "",
  guarantee_no: "",
  no_of_split_guarantee: "",
  amt_paid_to_sub: "",
  sep_deposit_amt: "",
  sep_deposit_no: "",
  sep_maturity_amt: "",
  sep_deposit_maturity_date: "",
  interest_rate: "",
  total_weight: "",
  valuation_amt: "",
  locker_location: "",
  no_of_item: "",
  info: "",
  suretySetData: [],
};

const NUMBER_OF_FIELDS = [
  "no_of_diminution",
  "no_of_guarantee",
  "no_of_policy",
  "no_of_item",
  "no_of_split_guarantee",
];

const COUNT_FIELD_BY_TYPE = {
  property_security: "no_of_charges",
  personal_surety: "no_of_guarantee",
  chit_undertaking: "no_of_charges",
  full_settlement: "no_of_diminution",
  continuous_property: "no_of_charges",
};

const COUNT_FIELD_BY_OTHER_TYPE = {
  gold_guarantee: "no_of_item",
  sip_guarantee: "no_of_split_guarantee",
  lic_policy: "no_of_policy",
};

const ROW_AFFECTING_FIELDS = [
  "no_of_charges",
  "no_of_guarantee",
  "no_of_diminution",
  "no_of_item",
  "no_of_split_guarantee",
  "no_of_policy",
  "final_surety_type",
  "personal_surety_type",
  "other_surety_type",
];

const removeName = (str) => str?.split("(")[0]?.trim();
function removeId(str) {
    return str.match(/\(([^)]+)\)/)?.[1];
  }

const SURETY_COMMENT_KEYS = [
  "chit_undertaking_value.final_surety_comment",
  "undertaking_values.final_surety_comment",
  "property_security_value.final_surety_comment",
  "personal_surety_value.final_surety_comment",
  "full_settlement_value.final_surety_comment",
  "final_settlement_value.final_surety_comment",
  "continuous_property_value.final_surety_comment",
  "bank_guarantee_value.final_surety_comment",
  "own_signature_value.final_surety_comment",
  "lic_policy_value.final_surety_comment",
  "sip_guarantee_value.final_surety_comment",
  "gold_guarantee_value.final_surety_comment",
];

const createEmptyRow = (block) => {
  switch (block.final_surety_type) {
    case "full_settlement":
      return {
        chit_id: "",
        full_name: "",
        future_dues: "",
        termination_date: "",
        settlement_amt: "",
      };

    case "personal_surety":
      return {
        ...(block.personal_surety_type === "employee_surety" && {
          employer_name: "",
          monthly_income: "",
          net_salary: "",
          is_salary_slip: "",
          //   salary_slip_doc: "",
        }),
        ...(block.personal_surety_type === "business_surety" && {
          annual_income: "",
          business_category: "",
          is_income_tax_paper: "",
          //   income_tax_paper_doc: "",
        }),
        name: "",
        address: "",
        aadhar_no: "",
        phone_no: "",
      };

    case "property_security":
      return {
        pledged_chit_id: "",
        pledged_name: "",
        pledged_future_due: "",
      };

    case "chit_undertaking":
      return {
        chit_id: "",
        full_name: "",
        termination_date: "",
        future_dues: "",
      };

    case "continuous_property":
      return {
        chit_id: "",
        lot_no: "",
        termination_date: "",
        future_dues: null,
        document_type: "",
        register_no: "",
        register_date: "",
        document_date: "",
      };

    case "others":
      return {
        ...(block.other_surety_type === "lic_policy" && {
          policy_holder_name: "",
          policy_no: "",
          policy_registration_no: "",
          registration_date: "",
          surrender_value: "",
        }),
        ...(block.other_surety_type === "sip_guarantee" && {
          split_guarantee_no: "",
          split_amt: "",
          maturity_date: "",
          maturity_amt: "",
        }),
        ...(block.other_surety_type === "gold_guarantee" && {
          item_name: "",
          item_weight: "",
        }),
      };

    default:
      return {};
  }
};

const resizeRows = (block) => {
  const countField =
    block.final_surety_type === "others"
      ? COUNT_FIELD_BY_OTHER_TYPE[block.other_surety_type]
      : COUNT_FIELD_BY_TYPE[block.final_surety_type];

  if (!countField) return { ...block, suretySetData: [] };

  const count = Number(block[countField]) || 0;
  const existing = Array.isArray(block.suretySetData)
    ? block.suretySetData
    : [];

  let nextRows;
  if (count > existing.length) {
    const additional = Array.from({ length: count - existing.length }, () =>
      createEmptyRow(block),
    );
    nextRows = [...existing, ...additional];
  } else if (count < existing.length) {
    nextRows = existing.slice(0, count);
  } else {
    nextRows = existing;
  }

  return { ...block, suretySetData: nextRows };
};

const cleanContinuousPropertyRows = (rows) =>
  rows.map(({ document_type, ...item }) => {
    if (document_type === "mere_deposit") {
      return {
        chit_id: item.chit_id,
        lot_no: item.lot_no,
        termination_date: item.termination_date,
        future_dues: item.future_dues,
        document_type,
        document_date: item.document_date,
      };
    }
    if (
      document_type === "registered_security_bond" ||
      document_type === "registered_memorandum"
    ) {
      return {
        chit_id: item.chit_id,
        lot_no: item.lot_no,
        termination_date: item.termination_date,
        future_dues: item.future_dues,
        document_type,
        register_no: item.register_no,
        register_date: item.register_date,
      };
    }
    return {
      chit_id: item.chit_id,
      lot_no: item.lot_no,
      termination_date: item.termination_date,
      future_dues: item.future_dues,
      document_type,
    };
  });

const buildPersonalSuretyFields = (block) => {
  const personalType = block.personal_surety_type;

  if (["employee_surety", "business_surety"].includes(personalType)) {
    return {
      personal_surety_value: {
        personal_surety_type: block.personal_surety_type,
        employee_type: block.employee_type,
        no_of_guarantee: Number(block.no_of_guarantee),
        ...(Number(block.no_of_guarantee) > 0 && {
          guarantee_values: block.suretySetData,
        }),
      },
    };
  }
  if (["spouse_surety", "pensioner_surety"].includes(personalType)) {
    return {
      personal_surety_value: {
        personal_surety_type: block.personal_surety_type,
        address: block.address,
      },
    };
  }
  if (personalType === "others") {
    return {
      personal_surety_value: {
        personal_surety_type: block.personal_surety_type,
        address: block.address,
        full_name: block.full_name,
        phone_no: block.phone_no,
        aadhar_no: block.aadhar_no,
        info: block.info,
      },
    };
  }
};

const buildBlockPayload = (block) => {
  const transformedType = Helpers.transform
    ? Helpers.transform(block.final_surety_type)
    : block.final_surety_type;

  const base = {
    final_surety_type: transformedType,
    final_surety_comment: block.final_surety_comment,
  };

  if (transformedType === "undertaking") {
    return {
      ...base,
      undertaking_values: {
        months: Number(block.months),
      },
    };
  }

  if (transformedType === "full_settlement") {
    return {
      ...base,
      full_settlement_value: {
        ...(Number(block.no_of_diminution) > 0 && {
          diminution_values: block.suretySetData,
        }),
        no_of_diminution: Number(block.no_of_diminution),
        final_surety_comment: block.final_surety_comment,
      },
    };
  }

  if (transformedType === "personal_surety") {
    return { ...base, ...buildPersonalSuretyFields(block) };
  }

  if (transformedType === "property_security") {
    return {
      ...base,
      property_security_value: {
        property_type: block.property_type,
        no_of_charges: Number(block.no_of_charges),
        property_value: {
          type: block.type,
          property_data: {
            document_holder: block.document_holder,
            ...((block.type === "registered_memorandum" ||
              block.type === "registered_security_bond") && {
              registration_no: block.registration_no,
              registration_date: block.registration_date,
            }),
            ...(block.type === "mere_deposit" && {
              document_no: block.document_no,
              document_date: block.document_date,
            }),
          },
        },
        ...(Number(block.no_of_charges) > 0 && {
          property_charges: block.suretySetData,
        }),
        final_surety_comment: block.final_surety_comment,
      },
    };
  }

  if (transformedType === "final_settlement") {
    return {
      ...base,
      final_settlement_value: {
        chit_id: block.chit_id,
        lot_no: block.lot_no,
        full_name: block.full_name,
        termination_date: block.termination_date,
        future_dues: Number(block.future_dues),
        remaining_duration: Number(block.remaining_duration),
        other_settlement: block.other_settlement,
        ...(block.other_settlement === true && {
          other_chit_id: block.other_chit_id,
          other_full_name: block.other_full_name,
          other_settlement_amt: Number(block.other_settlement_amt),
        }),
      },
    };
  }

  if (transformedType === "chit_undertaking") {
    return {
      ...base,
      chit_undertaking_value: {
        non_prized_chit: {
          chit_id: block.chit_id,
          full_name: block.full_name,
          termination_date: block.termination_date,
          chit_credit: {
            credit_values: {
              Amount: Number(block.final_amount),
              Dividened: Number(block.final_divident),
              Total: Number(block.final_total),
            },
          },
        },
        prized_chit: {
          no_of_charges: Number(block.no_of_charges),
          ...(Number(block.no_of_charges) > 0 && {
            charges_value: block.suretySetData,
          }),
        },
        final_surety_comment: block.final_surety_comment,
      },
    };
  }

  if (transformedType === "continuous_property") {
    return {
      ...base,
      continuous_property_value: {
        no_of_charges: Number(block.no_of_charges),
        property_holder: block.property_holder,
        property_type:block.property_type,
        ...(Number(block.no_of_charges) > 0 && {
          charges_datas: cleanContinuousPropertyRows(block.suretySetData),
        }),
        final_surety_comment: block.final_surety_comment,
      },
    };
  }

  if (block.final_surety_type === "others") {
    return {
      ...base,
      other_surety_type: block.other_surety_type,
      ...(block.other_surety_type === "bank_guarantee" && {
        bank_guarantee_value: {
          bank_name: block.bank_name,
          bank_guarantee_no: block.bank_guarantee_no,
          bank_guarantee_amt: Number(block.bank_guarantee_amt),
          issue_date: block.issue_date,
          valid_date: block.valid_date,
        },
      }),
      ...(block.other_surety_type === "lic_policy" && {
        lic_policy_value: {
          no_of_policy: Number(block.no_of_policy),
          ...(Number(block.no_of_policy) > 0 && {
            policy_details: block.suretySetData,
          }),
        },
      }),
      ...(block.other_surety_type === "sip_guarantee" && {
        sip_guarantee_value: {
          bank_name: block.bank_name,
          issued_date: block.issued_date,
          valid_date: block.valid_date,
          prize_amount: Number(block.prize_amount),
          guarantee_amount: Number(block.guarantee_amount),
          guarantee_no: block.guarantee_no,
          no_of_split_guarantee: Number(block.no_of_split_guarantee),
          amt_paid_to_sub: Number(block.amt_paid_to_sub),
          sep_deposit_amt: Number(block.sep_deposit_amt),
          ...(Number(block.sep_deposit_amt) && {
            sep_deposit_no: block.sep_deposit_no,
          }),
          sep_maturity_amt: Number(block.sep_maturity_amt),
          ...(Number(block.sep_maturity_amt) && {
            sep_deposit_maturity_date: block.sep_deposit_maturity_date,
          }),
          interest_rate: Number(block.interest_rate),
          ...(Number(block.no_of_split_guarantee) && {
            split_guarantee_details: block.suretySetData,
          }),
        },
      }),
      ...(block.other_surety_type === "gold_guarantee" && {
        gold_guarantee_value: {
          total_weight: block.total_weight,
          no_of_item: Number(block.no_of_item),
          valuation_amt: Number(block.valuation_amt),
          locker_location: block.locker_location,
          ...(Number(block.no_of_item) && {
            item_details: block.suretySetData,
          }),
        },
      }),
    };
  }

  return base;
};

export function usePaymentSurety({ editApplication, setShowForm }) {
  const cookies = new Cookies();
  const role = cookies.get("emp_role");
  const dispatch = useDispatch();
  const getGroups = useSelector((state) => getResourceCode(state, "getGroups"));
  const getAllChits = useSelector((state) =>
    getResourceCode(state, "getAllChits"),
  );

  const [suretyBlocks, setSuretyBlocks] = useState([
    { ...DEFAULT_SURETY_BLOCK },
  ]);
  const [suretyApplicantOption, setSuretyApplicantOptions] = useState({});
  const [applicantOption, setApplicantOptions] = useState();
  const [errorValidation, setErrorValidation] = useState({});
  const [isFetching, setIsFetching] = useState(false);
  const [loading, setLoading] = useState(false);
  const [itemsToShow, setItemsToShow] = useState(10);
  const [finalSuretyComment, setFinalSuretyComment] = useState({
    final_surety_comment: "",
    created_by: cookies.get("employee_role"),
  });
  const getAllApplications = useSelector((state) =>
    getResourceCode(state, "getAllApplications"),
  );

  const cachedData = useMemo(() => getAllChits, []);

  useEffect(() => {
    if (!getAllChits) {
      dispatch(fetchDynamicResource({ resourceType: "getAllChits" }));
    }
  }, [dispatch, getAllChits]);

  useEffect(() => {
    if (!getAllApplications) {
      dispatch(fetchDynamicResource({ resourceType: "getAllApplications" }));
    }
  }, [dispatch, getAllApplications]);

  useEffect(() => {
    if (!getGroups) {
      dispatch(fetchDynamicResource({ resourceType: "getGroups" }));
    }
  }, [dispatch, getGroups]);

  const loadMoreItems = useCallback(() => {
    if (isFetching || loading || itemsToShow >= cachedData?.length) return;
    setIsFetching(true);
    setLoading(true);
    setTimeout(() => {
      setItemsToShow((prev) => Math.min(prev + 10, cachedData?.length));
      setIsFetching(false);
      setLoading(false);
    }, 1000);
  }, [isFetching, loading, itemsToShow, cachedData]);

  const handleScroll = useCallback(
    (e) => {
      const bottom =
        e.target.scrollHeight - e.target.scrollTop <=
        e.target.clientHeight + 50;
      if (bottom && !isFetching && !loading) {
        loadMoreItems();
      }
    },
    [isFetching, loading, loadMoreItems],
  );

  const handleFinalSuretyBlock = useCallback(
    (blockIndex, e) => {
      const { name, value } = e.target;
      setErrorValidation((prevErrors) => {
        const updatedErrors = { ...prevErrors };
        Object.keys(updatedErrors).forEach((key) => {
          const lastKey = key.split(".").pop();
          if (lastKey === name) {
            delete updatedErrors[key];
          }
        });
        return updatedErrors;
      });

      setSuretyBlocks((prev) =>
        prev.map((block, i) => {
          if (i !== blockIndex) return block;

          // Reset block entirely when surety type changes
          if (name === "final_surety_type") {
            return {
              ...DEFAULT_SURETY_BLOCK,
              final_surety_type: value,
            };
          }

          if (NUMBER_OF_FIELDS.includes(name)) {
            const numValue = Number(value);
            if (numValue > 10) {
              toast.info(MaximumCount);
              return block;
            }
            return resizeRows({ ...block, [name]: value });
          }

          if (name === "no_of_charges") {
            const num = Number(value);
            if (num > 10) {
              toast.info(MaximumCount);
              return block;
            }
            return resizeRows({ ...block, [name]: value });
          }

          if (name === "other_chit_id" || name === "chit_id") {
            const filteredChitId = value;
            const selectedChitId = filteredChitId?.toLowerCase();
            const filteredApplications =
              getAllApplications?.filter((application) => {
                const appChitId = application?.chit_id?.toLowerCase();

                return appChitId === selectedChitId;
              }) || [];

            const applicantOptions = filteredApplications
              .filter((app) => !app?.lot_no?.startsWith("MFC-00"))
              .map((application, i) => ({
                id: i,
                name: `${application.lot_no} (${application.full_name})`,
              }));

            const sortedData = applicantOptions?.sort((a, b) => {
              const numA = Number(a.name.match(/MFC-(\d+)/)?.[1] || 0);
              const numB = Number(b.name.match(/MFC-(\d+)/)?.[1] || 0);
              return numA - numB;
            });

            setApplicantOptions(sortedData);

            const matchedGroup = getGroups?.find(
              (item) =>
                item?.chit_id?.toLowerCase() === filteredChitId?.toLowerCase(),
            );
            const formattedTerminationDate =
              matchedGroup?.termination_date &&
              moment(matchedGroup.termination_date).isValid()
                ? moment(matchedGroup.termination_date).format("DD-MM-YYYY")
                : "-";
            console.log(block, "block-=-=-");
            return {
              ...block,
              [name]: value,
              ...(name === "other_chit_id" && { other_full_name: "" }),
              ...(name === "chit_id" && {
                // lot_no: "",
                full_name: "",
                future_dues: "",
                termination_date: formattedTerminationDate,
              }),
            };
          }

          //   if (name === "property_value") {
          //     return {
          //       ...block,
          //       property_value: value,
          //     };
          //   }

          if (name === "lot_no") {
            const selectedItem = getAllApplications?.find(
              (item) => item.lot_no === removeName(value),
            );
            const futureDues = selectedItem?.future_dues || 0;
            const filteredChitId = selectedItem?.chit_id;
            const remainingDuration = selectedItem?.remaining_duration;
            const matchedGroupList = getGroups?.filter(
              (item) =>
                item?.chit_id?.toLowerCase() === filteredChitId?.toLowerCase(),
            );
            const data = Array.isArray(matchedGroupList)
              ? matchedGroupList[0]
              : matchedGroupList;
            const formattedTerminationDate =
              data?.termination_date && moment(data.termination_date).isValid()
                ? moment(data.termination_date).format("DD-MM-YYYY")
                : "-";

            return {
              ...block,
              full_name: removeId(value),
              remaining_duration: remainingDuration,
              [name]: value,
            };
          }

          if (name === "months") {
            const groupDuration = block.groupDuration;
            if (groupDuration && Number(value) > groupDuration) {
              toast.error(
                `Cannot exceed group duration of ${groupDuration} months`,
              );
              return block;
            }
          }

          let updated = { ...block, [name]: value };
          if (ROW_AFFECTING_FIELDS.includes(name)) {
            updated = resizeRows(updated);
          }
          return updated;
        }),
      );
    },
    [getGroups, getAllApplications],
  );

  //   const handleSuretysetChangeBlock = useCallback(
  //     (blockIndex, rowIndex, field, value) => {
  //       setSuretyBlocks((prev) =>
  //         prev.map((block, i) => {
  //           if (i !== blockIndex) return block;
  //           const updatedRows = (block.suretySetData || []).map((row, r) =>
  //             r === rowIndex ? { ...row, [field]: value } : row,
  //           );
  //           return { ...block, suretySetData: updatedRows };
  //         }),
  //       );
  //     },
  //     [],
  //   );

  const handleSuretysetChangeBlock = useCallback(
    (blockIndex, rowIndex, field, value) => {
      setSuretyBlocks((prev) =>
        prev.map((block, i) => {
          if (i !== blockIndex) return block;

          const updatedRows = block.suretySetData.map((row, r) => {
            if (r !== rowIndex) return row;
            if (field === "chit_id" || field === "pledged_chit_id") {
              const matchedGroup = getGroups?.find(
                (item) => item?.chit_id?.toLowerCase() === value?.toLowerCase(),
              );

              const formattedTerminationDate =
                matchedGroup?.termination_date &&
                moment(matchedGroup.termination_date).isValid()
                  ? moment(matchedGroup.termination_date).format("DD-MM-YYYY")
                  : "-";

              return {
                ...row,
                [field]: value,

                ...(field === "pledged_chit_id"
                  ? {
                      pledged_name: "",
                      pledged_future_due: "",
                      pledged_termination_date: formattedTerminationDate,
                    }
                  : {
                      full_name: "",
                      future_dues: "",
                      termination_date: formattedTerminationDate,
                      //   lot_no: "",
                    }),
              };
            }

            return {
              ...row,
              [field]: value,
            };
          });

          return {
            ...block,
            suretySetData: updatedRows,
          };
        }),
      );
      if (field === "chit_id" || field === "pledged_chit_id") {
        const selectedChitId = value?.toLowerCase();

        const filteredApplications =
          getAllApplications?.filter((application) => {
            const appChitId = application?.chit_id?.toLowerCase();

            return appChitId === selectedChitId;
          }) || [];

        const applicantOptions = filteredApplications
          .filter((app) => !app?.lot_no?.startsWith("MFC-00"))
          .map((application, i) => ({
            id: i,
            name: `${application.lot_no} (${application.full_name})`,
          }));

        const sortedData = applicantOptions?.sort((a, b) => {
          const numA = Number(a.name.match(/MFC-(\d+)/)?.[1] || 0);
          const numB = Number(b.name.match(/MFC-(\d+)/)?.[1] || 0);
          return numA - numB;
        });

        setSuretyApplicantOptions((prev) => ({
          ...prev,
          [`${blockIndex}_${rowIndex}`]: sortedData,
        }));
      }
    },
    [getGroups, getAllApplications, suretyBlocks],
  );

  const addSuretyBlock = useCallback(() => {
    setSuretyBlocks((prev) => [...prev, { ...DEFAULT_SURETY_BLOCK }]);
  }, []);

  const removeSuretyBlock = useCallback((blockIndex) => {
    setSuretyBlocks((prev) => {
      if (prev.length === 1) return prev;
      return prev.filter((_, i) => i !== blockIndex);
    });
  }, []);

  const handleFinalSuretyComment = useCallback((e) => {
    setFinalSuretyComment((prev) => ({
      ...prev,
      final_surety_comment: e.target.value,
    }));
  }, []);

  const handleOtherSettlementToggle = useCallback((blockIndex) => {
    setSuretyBlocks((prev) =>
      prev.map((b, i) =>
        i === blockIndex ? { ...b, other_settlement: !b.other_settlement } : b,
      ),
    );
  }, []);

  // Always returns an array, per your requirement — one block or many.
  const buildSuretyPayload = useCallback(() => {
    return {
      final_surety_details: suretyBlocks.map((block) =>
        buildBlockPayload({
          ...block,
          final_surety_comment: finalSuretyComment.final_surety_comment,
        }),
      ),
      created_by: cookies.get("emp_role"),
    };
  }, [suretyBlocks, finalSuretyComment]);

  const handleFinalSuretySave = useCallback(async () => {
    if (
      role !== "Associates-Payment" &&
      role !== "Assistant Manager-Payment" &&
      role !== "General Manager-Payment"
    ) {
      Swal.fire({
        title: "Warning",
        text: "You are not authorized to rejected the application",
        icon: "warning",
        confirmButtonText: "Ok",
      });
      return;
    }

    const postData = buildSuretyPayload();
    const { isValid, errorValidation: fieldErrors } =
      Helpers.validateAllFields(postData);
    if (!isValid) {
      setErrorValidation(fieldErrors);
      console.log(errorValidation, "error==-=-=");
      return;
    }
    console.log(JSON.stringify(postData, null, 2));
    // try {
    //   const response = await dispatch(
    //     createDynamicResource({
    //       resourceType: "createFinalSurety",
    //       params: { applicant_id: editApplication?.applicant_id },
    //       data: postData,
    //     }),
    //   );
    //   if (response?.payload?.data?.status === 201) {
    //     setShowForm(false);
    //     await dispatch(fetchDynamicResource({ resourceType: "getAllApplications" }));
    //   }
    // } catch (e) {
    //   console.log(e);
    // }
  }, [role, buildSuretyPayload, dispatch, editApplication, setShowForm]);

  return {
    suretyBlocks,
    suretyApplicantOption,
    applicantOption,
    errorValidation,
    loading,
    itemsToShow,
    getAllChits,
    finalSuretyComment,
    suretyComments: SURETY_COMMENT_KEYS,
    handleScroll,
    handleFinalSuretyBlock,
    handleSuretysetChangeBlock,
    addSuretyBlock,
    removeSuretyBlock,
    handleFinalSuretyComment,
    handleOtherSettlementToggle,
    handleFinalSuretySave,
    removeName,
  };
}
