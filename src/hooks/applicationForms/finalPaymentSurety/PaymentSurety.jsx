import { Checkbox, Grid, IconButton, Radio, RadioGroup } from "@mui/material";
import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";
import moment from "moment";
import Helpers from "../../../utills/Helpers";
import TouchButton from "../../../components/Buttons/TouchButton";
import TextAreaComponent from "../../../components/TextAreaComponent";
import DateComponent from "../../../components/DateComponent";
import InputComponent from "../../../components/InputComponent";
import DropDown from "../../../components/DropDown";
import CheckBoxComponent from "../../../components/CheckBoxComponent";
import local from "../../../utills/LocalDatabase";
import { font1, text_color } from "../../../utills/style";
import { usePaymentSurety } from "./usePaymentSurety";
import FileUpload from "../../../components/FileUpload";

export default function PaymentSurety({
  editApplication,
  setShowForm,
  getGroups,
  getAllApplications,
}) {
  const {
    suretyBlocks,
    applicantOption,
    suretyApplicantOption,
    errorValidation,
    loading,
    itemsToShow,
    getAllChits,
    finalSuretyComment,
    suretyComments,
    handleScroll,
    handleFinalSuretyBlock,
    handleSuretysetChangeBlock,
    addSuretyBlock,
    removeSuretyBlock,
    handleFinalSuretyComment,
    handleOtherSettlementToggle,
    handleFinalSuretySave,
    removeName,
  } = usePaymentSurety({
    editApplication,
    setShowForm,
    getGroups,
    getAllApplications,
  });
  return (
    <>
      {suretyBlocks.map((block, blockIndex) => {
        const finalSelectedSurity = Helpers.removeUnderscore
          ? Helpers.removeUnderscore(block.final_surety_type)
          : block.final_surety_type;
        const finalPersonalSurety = block.personal_surety_type;
        const SuretysetData = block.suretySetData || [];
        const onChange = (e) => handleFinalSuretyBlock(blockIndex, e);
        const onSuretysetChange = (rowIndex, field, value) =>
          handleSuretysetChangeBlock(blockIndex, rowIndex, field, value);
        const errKey = (suffix) =>
          `final_surety_details.${blockIndex}.${suffix}`;

        return (
          <Grid
            container
            spacing={2}
            key={blockIndex}
            sx={{
              border: "1px solid #31396c",
              borderRadius: "8px",
              padding: "16px",
              margin: "12px 0px 0px 0px",
              position: "relative",
            }}
          >
            <Grid
              item
              xl={12}
              lg={12}
              md={12}
              sm={12}
              xs={12}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontFamily: "Garet",
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "#b1d0e0",
                }}
              >
                Surety {blockIndex + 1}
              </span>
              {suretyBlocks.length > 1 && (
                <IconButton
                  size="small"
                  onClick={() => removeSuretyBlock(blockIndex)}
                  sx={{ color: "#e57373" }}
                  aria-label={`Remove surety ${blockIndex + 1}`}
                >
                  <RemoveCircleOutlineIcon fontSize="small" />
                </IconButton>
              )}
            </Grid>

            <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
              <DropDown
                isLabel
                label={"Surety Type"}
                data={local.surety_type}
                name={"final_surety_type"}
                value={Helpers.transformString(block.final_surety_type)}
                onChange={onChange}
                error={errorValidation[errKey("final_surety_type")]}
              />
            </Grid>
            {finalSelectedSurity === "undertaking" && (
              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                <InputComponent
                  isLabel
                  label={"No. of Months"}
                  size={"small"}
                  name={"months"}
                  value={Number(block.months)}
                  onChange={onChange}
                  number
                  errorMessage={
                    errorValidation[errKey("undertaking_values.months")] &&
                    "Undertaking months is required*"
                  }
                />
              </Grid>
            )}
            {finalSelectedSurity === "property_security" && (
              <>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Property Type"}
                    data={local.finalSecurityDrop}
                    name={"property_type"}
                    value={Helpers.transformString(block.property_type)}
                    onChange={onChange}
                    error={
                      errorValidation[
                        errKey("property_security_value.property_type")
                      ]
                    }
                  />
                </Grid>
                {local.finalSecurity.includes(block.property_type) && (
                  <Grid
                    container
                    sx={{
                      paddingTop: "16px",
                      paddingLeft: "24px",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "0.5rem",
                      flexDirection: "column",
                    }}
                  >
                    <RadioGroup
                      name="type"
                      value={block.type || ""}
                      onChange={onChange}
                    >
                      <Grid
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                          fontFamily: "Garet",
                        }}
                        item
                        xl={12}
                        lg={12}
                        md={12}
                        sm={12}
                        xs={12}
                      >
                        <Radio
                          value="registered_security_bond"
                          sx={{
                            color: "white",
                            "&.Mui-checked": {
                              color: "white",
                            },
                          }}
                        />
                        <p
                          style={{
                            fontSize: "1rem",
                            color: "#b1d0e0",
                            fontWeight: 400,
                          }}
                        >
                          Registered Security Bond
                        </p>
                      </Grid>
                      <Grid
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                          fontFamily: "Garet",
                        }}
                        item
                        xl={12}
                        lg={12}
                        md={12}
                        sm={12}
                        xs={12}
                      >
                        <Radio
                          value="mere_deposit"
                          sx={{
                            color: "white",
                            "&.Mui-checked": {
                              color: "white",
                            },
                          }}
                        />
                        <p
                          style={{
                            fontSize: "1rem",
                            color: "#b1d0e0",
                            fontWeight: 400,
                          }}
                        >
                          Mere Deposit
                        </p>
                      </Grid>
                      <Grid
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                          fontFamily: "Garet",
                        }}
                        item
                        xl={12}
                        lg={12}
                        md={12}
                        sm={12}
                        xs={12}
                      >
                        <Radio
                          value="registered_memorandum"
                          sx={{
                            color: "white",
                            "&.Mui-checked": {
                              color: "white",
                            },
                          }}
                        />
                        <p
                          style={{
                            fontSize: "1rem",
                            color: "#b1d0e0",
                            fontWeight: 400,
                          }}
                        >
                          Registered Memorandum
                        </p>
                      </Grid>
                    </RadioGroup>
                    {errorValidation[
                      errKey("property_security_value.property_value.type")
                    ] && (
                      <span
                        style={{
                          color: "#f3de05",
                          margin: 0,
                          letterSpacing: 1.5,
                          fontSize: 10,
                          fontWeight: 600,
                          fontFamily: "Garet",
                          lineHeight: 1,
                        }}
                      >
                        Property Value is Required *
                      </span>
                    )}
                  </Grid>
                )}
                <Grid
                  container
                  paddingLeft={"1rem"}
                  paddingTop={"1rem"}
                  spacing={2}
                >
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Document Holder"}
                      name={"document_holder"}
                      value={block.document_holder}
                      size={"small"}
                      onChange={onChange}
                      letter
                      errorMessage={
                        errorValidation[
                          errKey(
                            "property_security_value.property_value.property_data.document_holder",
                          )
                        ]
                      }
                    />
                  </Grid>
                  {(block.type === "registered_security_bond" ||
                    block.type === "registered_memorandum") && (
                    <>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label={"Registration Number"}
                          name={"registration_no"}
                          value={block.registration_no}
                          size={"small"}
                          onChange={onChange}
                          errorMessage={
                            errorValidation[
                              errKey(
                                "property_security_value.property_value.property_data.registration_no",
                              )
                            ]
                          }
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DateComponent
                          isLabel
                          label={"Registration Date"}
                          name={"registration_date"}
                          value={block.registration_date}
                          size={"small"}
                          onChange={onChange}
                        />
                        {errorValidation[
                          errKey(
                            "property_security_value.property_value.property_data.registration_date",
                          )
                        ] && (
                          <span
                            style={{
                              color: "#f3de05",
                              margin: 0,
                              letterSpacing: 1.5,
                              fontSize: 10,
                              fontWeight: 600,
                              fontFamily: "Garet",
                              lineHeight: 1,
                            }}
                          >
                            Registration Date is Required *
                          </span>
                        )}
                      </Grid>
                    </>
                  )}

                  {block.type === "mere_deposit" && (
                    <>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label={"Document Number"}
                          name={"document_no"}
                          value={block.document_no}
                          size={"small"}
                          onChange={onChange}
                          errorMessage={
                            errorValidation[
                              errKey(
                                "property_security_value.property_value.property_data.document_no",
                              )
                            ]
                          }
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DateComponent
                          isLabel
                          label={"Document Date"}
                          name={"document_date"}
                          value={block.document_date}
                          size={"small"}
                          onChange={onChange}
                        />
                        {errorValidation[
                          errKey(
                            "property_security_value.property_value.property_data.document_date",
                          )
                        ] && (
                          <span
                            style={{
                              color: "#f3de05",
                              margin: 0,
                              letterSpacing: 1.5,
                              fontSize: 10,
                              fontWeight: 600,
                              fontFamily: "Garet",
                              lineHeight: 1,
                            }}
                          >
                            Document Date is Required *
                          </span>
                        )}
                      </Grid>
                    </>
                  )}

                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label="Number of charges"
                      size="small"
                      name="no_of_charges"
                      value={Number(block.no_of_charges)}
                      onChange={onChange}
                      number
                      errorMessage={
                        errorValidation[
                          errKey("property_security_value.property_charges")
                        ]
                      }
                    />
                  </Grid>

                  <Grid container pl={2} pt={2} spacing={2}>
                    {SuretysetData.map((guaranty, index) => (
                      <Grid
                        container
                        paddingTop={2}
                        spacing={2}
                        key={index}
                        sx={{
                          border: "2px solid #31396c",
                          padding: "10px",
                          margin: " 12px 0px 0px 16px",
                        }}
                      >
                        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                          <span
                            style={{
                              fontFamily: "Garet",
                              fontSize: "16px",
                              fontWeight: 600,
                              color: "#b1d0e0",
                              position: "relative",
                              top: "-10px",
                              left: "-10px",
                            }}
                          >
                            {" "}
                            {index + 1} .
                          </span>
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            isSearch
                            label={"Pledged Chit ID"}
                            size={"small"}
                            data={getAllChits}
                            name={"pledged_chit_id"}
                            value={guaranty?.pledged_chit_id}
                            onChange={(e) =>
                              onSuretysetChange(
                                index,
                                "pledged_chit_id",
                                e.target.value,
                              )
                            }
                            error={
                              errorValidation[
                                errKey(
                                  `property_security_value.property_charges.${index}.pledged_chit_id`,
                                )
                              ]
                            }
                          />
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DropDown
                            isLabel
                            label={"Pledged Lot No"}
                            data={
                              suretyApplicantOption?.[
                                `${blockIndex}_${index}`
                              ] || []
                            }
                            name={"pledged_name"}
                            value={guaranty?.pledged_name}
                            onChange={(e) =>
                              onSuretysetChange(
                                index,
                                "pledged_name",
                                e.target.value,
                              )
                            }
                            isSearch
                            error={
                              errorValidation[
                                errKey(
                                  `property_security_value.property_charges.${index}.pledged_name`,
                                )
                              ]
                            }
                          />
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label={"Future Dues"}
                            size={"small"}
                            name={"pledged_future_due"}
                            value={guaranty?.pledged_future_due}
                            onChange={(e) =>
                              onSuretysetChange(
                                index,
                                "pledged_future_due",
                                e.target.value,
                              )
                            }
                            number
                            // errorMessage={
                            //   errorValidation[
                            //     errKey(
                            //       `property_security_value.property_charges.${index}.pledged_future_due`,
                            //     )
                            //   ]
                            // }
                          />
                        </Grid>
                      </Grid>
                    ))}
                  </Grid>
                </Grid>
              </>
            )}

            {finalSelectedSurity === "personal_surety" && (
              <>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Personal / Business Type"}
                    data={local.personalSurety}
                    name={"personal_surety_type"}
                    value={Helpers.transformString(block.personal_surety_type)}
                    onChange={onChange}
                    error={errorValidation[errKey("personal_surety_type")]}
                  />
                </Grid>
                {["employee_surety", "business_surety"].includes(
                  finalPersonalSurety,
                ) ? (
                  <>
                    {finalPersonalSurety === "employee_surety" && (
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          label="Employee Type"
                          data={local.employeeType}
                          name="employee_type"
                          value={Helpers.transformString(block.employee_type)}
                          onChange={onChange}
                          error={
                            errorValidation[
                              errKey("personal_surety_value.employee_type")
                            ]
                          }
                        />
                      </Grid>
                    )}
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label="Number of Guarantee"
                        size="small"
                        name="no_of_guarantee"
                        value={Number(block.no_of_guarantee)}
                        onChange={onChange}
                        number
                        errorMessage={
                          errorValidation[
                            errKey("personal_surety_value.no_of_guarantee")
                          ]
                        }
                      />
                    </Grid>
                    <Grid container pl={2} pt={2} spacing={2}>
                      {SuretysetData.map((guaranty, index) => (
                        <Grid
                          container
                          paddingTop={2}
                          spacing={2}
                          key={index}
                          sx={{
                            border: "2px solid #31396c",
                            padding: "10px",
                            margin: " 12px 0px 0px 16px",
                          }}
                        >
                          <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                            <span
                              style={{
                                fontFamily: "Garet",
                                fontSize: "16px",
                                fontWeight: 600,
                                color: "#b1d0e0",
                                position: "relative",
                                top: "-10px",
                                left: "-10px",
                              }}
                            >
                              {" "}
                              {index + 1} .
                            </span>
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label="Name"
                              name={"name"}
                              value={guaranty.name}
                              size={"small"}
                              onChange={(e) =>
                                onSuretysetChange(index, "name", e.target.value)
                              }
                              errorMessage={
                                errorValidation[
                                  errKey(
                                    `personal_surety_value.guarantee_values.${index}.name`,
                                  )
                                ]
                              }
                            />
                          </Grid>
                          {finalPersonalSurety === "employee_surety" && (
                            <>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Employer Name"
                                  name={"employer_name"}
                                  value={guaranty.employer_name}
                                  size={"small"}
                                  onChange={(e) =>
                                    onSuretysetChange(
                                      index,
                                      "employer_name",
                                      e.target.value,
                                    )
                                  }
                                  errorMessage={
                                    errorValidation[
                                      errKey(
                                        `personal_surety_value.guarantee_values.${index}.employer_name`,
                                      )
                                    ]
                                  }
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Net Salary"
                                  value={guaranty.net_salary}
                                  size={"small"}
                                  onChange={(e) =>
                                    onSuretysetChange(
                                      index,
                                      "net_salary",
                                      e.target.value,
                                    )
                                  }
                                  number
                                  errorMessage={
                                    errorValidation[
                                      errKey(
                                        `personal_surety_value.guarantee_values.${index}.net_salary`,
                                      )
                                    ]
                                  }
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Monthly Income"
                                  size="small"
                                  value={guaranty.monthly_income}
                                  onChange={(e) =>
                                    onSuretysetChange(
                                      index,
                                      "monthly_income",
                                      e.target.value,
                                    )
                                  }
                                  number
                                  errorMessage={
                                    errorValidation[
                                      errKey(
                                        `personal_surety_value.guarantee_values.${index}.monthly_income`,
                                      )
                                    ]
                                  }
                                />
                              </Grid>
                            </>
                          )}
                          {finalPersonalSurety === "business_surety" && (
                            <>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Business Category"
                                  value={guaranty.business_category}
                                  size={"small"}
                                  onChange={(e) =>
                                    onSuretysetChange(
                                      index,
                                      "business_category",
                                      e.target.value,
                                    )
                                  }
                                  errorMessage={
                                    errorValidation[
                                      errKey(
                                        `personal_surety_value.guarantee_values.${index}.business_category`,
                                      )
                                    ]
                                  }
                                />
                              </Grid>
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <InputComponent
                                  isLabel
                                  label="Business Annual Salary"
                                  value={guaranty.annual_income}
                                  size={"small"}
                                  onChange={(e) =>
                                    onSuretysetChange(
                                      index,
                                      "annual_income",
                                      e.target.value,
                                    )
                                  }
                                  number
                                  errorMessage={
                                    errorValidation[
                                      errKey(
                                        `personal_surety_value.guarantee_values.${index}.annual_income`,
                                      )
                                    ]
                                  }
                                />
                              </Grid>
                            </>
                          )}
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label="Phone Number"
                              value={guaranty?.phone_no}
                              size={"small"}
                              onChange={(e) =>
                                onSuretysetChange(
                                  index,
                                  "phone_no",
                                  e.target.value,
                                )
                              }
                              number
                              maxLength={10}
                              errorMessage={
                                errorValidation[
                                  errKey(
                                    `personal_surety_value.guarantee_values.${index}.phone_no`,
                                  )
                                ]
                              }
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label="Aadhar Number"
                              value={guaranty.aadhar_no}
                              size={"small"}
                              onChange={(e) =>
                                onSuretysetChange(
                                  index,
                                  "aadhar_no",
                                  e.target.value,
                                )
                              }
                              adhar
                              maxLength={12}
                              errorMessage={
                                errorValidation[
                                  errKey(
                                    `personal_surety_value.guarantee_values.${index}.aadhar_no`,
                                  )
                                ]
                              }
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label="Address"
                              value={guaranty.address}
                              size={"small"}
                              onChange={(e) =>
                                onSuretysetChange(
                                  index,
                                  "address",
                                  e.target.value,
                                )
                              }
                              errorMessage={
                                errorValidation[
                                  errKey(
                                    `personal_surety_value.guarantee_values.${index}.address`,
                                  )
                                ]
                              }
                            />
                          </Grid>
                          {finalPersonalSurety === "business_surety" ? (
                            <>
                              {" "}
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DropDown
                                  isLabel
                                  label="Business IT Paper"
                                  name={"is_income_tax_paper"}
                                  value={Helpers.toCapitalize(
                                    guaranty.is_income_tax_paper,
                                  )}
                                  data={local.dropdown}
                                  onChange={(e) =>
                                    onSuretysetChange(
                                      index,
                                      "is_income_tax_paper",
                                      e.target.value,
                                    )
                                  }
                                />
                              </Grid>
                              {/* <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                              <FileUpload
                                labels={["Income Tax Document"]}
                                data={guaranty.income_tax_paper_doc}
                                formType={"income_tax_paper_doc"}
                                onFileChange={(formType, key, files) =>
                                  onSuretysetChange(
                                    index,
                                    "income_tax_paper_doc",
                                    files?.[0] || null,
                                  )
                                }
                              />
                              </Grid> */}
                            </>
                          ) : finalPersonalSurety === "employee_surety" ? (
                            <>
                              {" "}
                              <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <DropDown
                                  isLabel
                                  label="Salary Slip"
                                  name={"is_salary_slip"}
                                  value={Helpers.toCapitalize(
                                    guaranty.is_salary_slip,
                                  )}
                                  data={local.dropdown}
                                  onChange={(e) =>
                                    onSuretysetChange(
                                      index,
                                      "is_salary_slip",
                                      e.target.value,
                                    )
                                  }
                                />
                              </Grid>
                              {/* <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                                <FileUpload
                                  labels={["Salary Slip Document"]}
                                  data={guaranty.salary_slip_doc}
                                  formType={"salary_slip_doc"}
                                  onFileChange={(e) =>
                                    onSuretysetChange(
                                      index,
                                      "salary_slip_doc",
                                      e.target.value,
                                    )
                                  }
                                />
                              </Grid> */}
                            </>
                          ) : null}
                        </Grid>
                      ))}
                    </Grid>
                  </>
                ) : ["spouse_surety", "pensioner_surety"].includes(
                    block.personal_surety_type,
                  ) ? (
                  <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                    <TextAreaComponent
                      isLabel
                      textAreaLabel="Address"
                      name="address"
                      value={block.address || ""}
                      onChange={onChange}
                      size="small"
                      error={
                        errorValidation[errKey("personal_surety_value.address")]
                      }
                    />
                  </Grid>
                ) : block.personal_surety_type === "others" ? (
                  <>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label="Full Name"
                        name={"full_name"}
                        size={"small"}
                        value={block.full_name}
                        onChange={onChange}
                        errorMessage={
                          errorValidation[
                            errKey("personal_surety_value.full_name")
                          ]
                        }
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label="Phone Number"
                        name={"phone_no"}
                        size={"small"}
                        value={block.phone_no}
                        onChange={onChange}
                        maxLength={10}
                        number
                        errorMessage={
                          errorValidation[
                            errKey("personal_surety_value.phone_no")
                          ]
                        }
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label="Aadhar Number"
                        name={"aadhar_no"}
                        size={"small"}
                        value={block.aadhar_no}
                        onChange={onChange}
                        adhar
                        maxLength={12}
                        errorMessage={
                          errorValidation[
                            errKey("personal_surety_value.aadhar_no")
                          ]
                        }
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label="Information*"
                        name={"info"}
                        size={"small"}
                        value={block.info}
                        onChange={onChange}
                        errorMessage={
                          errorValidation[errKey("personal_surety_value.info")]
                        }
                      />
                    </Grid>
                    <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                      <TextAreaComponent
                        isLabel
                        textAreaLabel={"Address"}
                        name={"address"}
                        value={block.address}
                        onChange={onChange}
                        size={"small"}
                        style={{ height: "100px" }}
                        error={
                          errorValidation[
                            errKey("personal_surety_value.address")
                          ]
                        }
                      />
                    </Grid>
                  </>
                ) : null}
              </>
            )}
            {finalSelectedSurity === "chit_undertaking" && (
              <>
                <Grid
                  container
                  spacing={2}
                  p={2}
                  sx={{
                    padding: "16px",
                  }}
                >
                  <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                    <h1
                      style={{
                        fontFamily: "Garet",
                        fontSize: "1rem",
                        fontWeight: 600,
                        color: "#adcbdd",
                      }}
                    >
                      Non Priced & Chit Credit :
                    </h1>
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DropDown
                      isLabel
                      label={"Chit Id"}
                      data={getAllChits}
                      name={"chit_id"}
                      value={block.chit_id}
                      onChange={onChange}
                      isSearch
                      onScroll={handleScroll}
                      loading={loading}
                      itemsToShow={itemsToShow}
                      error={
                        errorValidation[
                          errKey(
                            "chit_undertaking_value.non_prized_chit.chit_id",
                          )
                        ]
                      }
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DropDown
                      isLabel
                      label={"Full Name"}
                      name={"full_name"}
                      data={applicantOption}
                      value={block.full_name}
                      onChange={onChange}
                      isSearch
                      error={
                        errorValidation[
                          errKey(
                            "chit_undertaking_value.non_prized_chit.full_name",
                          )
                        ]
                      }
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <DateComponent
                      label={"Termination Date"}
                      name={"termination_date"}
                      value={
                        block.termination_date
                          ? moment(block.termination_date, "DD-MM-YYYY").format(
                              "YYYY-MM-DD",
                            )
                          : ""
                      }
                      disabled
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Amount"}
                      name={"final_amount"}
                      value={Number(block.final_amount)}
                      size={"small"}
                      onChange={onChange}
                      number
                      errorMessage={
                        errorValidation[
                          errKey(
                            "chit_undertaking_value.non_prized_chit.Amount",
                          )
                        ]
                      }
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Dividend"}
                      name={"final_divident"}
                      value={Number(block.final_divident)}
                      size={"small"}
                      onChange={onChange}
                      number
                      errorMessage={
                        errorValidation[
                          errKey(
                            "chit_undertaking_value.non_prized_chit.Dividened",
                          )
                        ]
                      }
                    />
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label={"Total"}
                      size={"small"}
                      name={"final_total"}
                      value={Number(block.final_total)}
                      onChange={onChange}
                      number
                      errorMessage={
                        errorValidation[
                          errKey("chit_undertaking_value.non_prized_chit.Total")
                        ]
                      }
                    />
                  </Grid>
                </Grid>
                <Grid
                  container
                  spacing={2}
                  p={2}
                  sx={{
                    padding: "16px",
                  }}
                >
                  <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                    <h1
                      style={{
                        fontFamily: "Garet",
                        fontSize: "1rem",
                        fontWeight: 600,
                        color: "#adcbdd",
                      }}
                    >
                      Priced :
                    </h1>
                  </Grid>
                  <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                    <InputComponent
                      isLabel
                      label="Number of Charges"
                      size="small"
                      name={"no_of_charges"}
                      value={Number(block.no_of_charges)}
                      onChange={onChange}
                      number
                    />
                  </Grid>
                  {SuretysetData.map((guaranty, index) => (
                    <Grid
                      container
                      paddingTop={2}
                      spacing={2}
                      key={index}
                      sx={{
                        border: "2px solid #31396c",
                        padding: "10px",
                        margin: " 12px 0px 0px 16px",
                      }}
                    >
                      <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                        <span
                          style={{
                            fontFamily: "Garet",
                            fontSize: "16px",
                            fontWeight: 600,
                            color: "#b1d0e0",
                            position: "relative",
                            top: "-10px",
                            left: "-10px",
                          }}
                        >
                          {" "}
                          {index + 1} .
                        </span>
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          label={"Chit Id"}
                          data={getAllChits}
                          value={guaranty?.chit_id}
                          onChange={(e) =>
                            onSuretysetChange(index, "chit_id", e.target.value)
                          }
                          isSearch
                          onScroll={handleScroll}
                          loading={loading}
                          itemsToShow={itemsToShow}
                          error={
                            errorValidation[
                              errKey(
                                `chit_undertaking_value.prized_chit.charges_value.${index}.chit_id`,
                              )
                            ]
                          }
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          label={"Full Name"}
                          data={
                            suretyApplicantOption?.[`${blockIndex}_${index}`] ||
                            []
                          }
                          value={guaranty?.full_name}
                          onChange={(e) =>
                            onSuretysetChange(
                              index,
                              "full_name",
                              e.target.value,
                            )
                          }
                          isSearch
                          error={
                            errorValidation[
                              errKey(
                                `chit_undertaking_value.prized_chit.charges_value.${index}.full_name`,
                              )
                            ]
                          }
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DateComponent
                          label={"Termination Date"}
                          name={"termination_date"}
                          value={
                            guaranty?.termination_date
                              ? moment(
                                  guaranty?.termination_date,
                                  "DD-MM-YYYY",
                                ).format("YYYY-MM-DD")
                              : ""
                          }
                          disabled
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label={"Future Dues"}
                          size={"small"}
                          value={guaranty?.future_dues}
                          onChange={(e) =>
                            onSuretysetChange(
                              index,
                              "future_dues",
                              e.target.value,
                            )
                          }
                          number
                          //   errorMessage={
                          //     errorValidation[
                          //       errKey(
                          //         `chit_undertaking_value.prized_chit.charges_value.${index}.future_dues`,
                          //       )
                          //     ]
                          //   }
                        />
                      </Grid>
                    </Grid>
                  ))}
                </Grid>
              </>
            )}
            {finalSelectedSurity === "full_settlement" && (
              <>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label="Diminution"
                    size="small"
                    name="no_of_diminution"
                    value={Number(block.no_of_diminution)}
                    onChange={onChange}
                    number
                    errorMessage={
                      errorValidation[
                        errKey("full_settlement_value.no_of_diminution")
                      ]
                    }
                  />
                </Grid>
                <Grid container pl={2} pt={2} spacing={2}>
                  {SuretysetData.map((guaranty, index) => (
                    <Grid
                      container
                      paddingTop={2}
                      spacing={2}
                      key={index}
                      sx={{
                        border: "2px solid #31396c",
                        padding: "10px",
                        margin: "12px 0px 0px 16px",
                      }}
                    >
                      <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                        <span
                          style={{
                            fontFamily: "Garet",
                            fontSize: "16px",
                            fontWeight: 600,
                            color: "#b1d0e0",
                            position: "relative",
                            top: "-10px",
                            left: "-10px",
                          }}
                        >
                          {" "}
                          {index + 1} .
                        </span>
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          label={"Chit Id"}
                          data={getAllChits}
                          name={"chit_id"}
                          value={guaranty.chit_id}
                          onChange={(e) =>
                            onSuretysetChange(index, "chit_id", e.target.value)
                          }
                          isSearch
                          onScroll={handleScroll}
                          loading={loading}
                          itemsToShow={itemsToShow}
                          error={
                            errorValidation[
                              errKey(
                                `full_settlement_value.diminution_values.${index}.chit_id`,
                              )
                            ]
                          }
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          label={"Lot No"}
                          data={
                            suretyApplicantOption?.[`${blockIndex}_${index}`] ||
                            []
                          }
                          name={"full_name"}
                          value={guaranty?.full_name}
                          onChange={(e) =>
                            onSuretysetChange(
                              index,
                              "full_name",
                              e.target.value,
                            )
                          }
                          isSearch
                          error={
                            errorValidation[
                              errKey(
                                `full_settlement_value.diminution_values.${index}.full_name`,
                              )
                            ] && "Lot No is required*"
                          }
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DateComponent
                          label={"Termination Date"}
                          name={"termination_date"}
                          value={
                            guaranty?.termination_date
                              ? moment(
                                  guaranty?.termination_date,
                                  "DD-MM-YYYY",
                                ).format("YYYY-MM-DD")
                              : ""
                          }
                          disabled
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label="Settlement Amount"
                          size="small"
                          name={"settlement_amt"}
                          value={guaranty.settlement_amt}
                          number
                          onChange={(e) =>
                            onSuretysetChange(
                              index,
                              "settlement_amt",
                              e.target.value,
                            )
                          }
                          errorMessage={
                            errorValidation[
                              errKey(
                                `full_settlement_value.diminution_values.${index}.settlement_amt`,
                              )
                            ]
                          }
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label={"Future Dues"}
                          size={"small"}
                          value={guaranty?.future_dues}
                          onChange={(e) =>
                            onSuretysetChange(
                              index,
                              "future_dues",
                              e.target.value,
                            )
                          }
                        />
                      </Grid>
                    </Grid>
                  ))}
                </Grid>
              </>
            )}
            {finalSelectedSurity === "final_settlement" && (
              <>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    isSearch
                    label={"Chit ID"}
                    name={"chit_id"}
                    value={block.chit_id}
                    size={"small"}
                    data={getAllChits}
                    onChange={onChange}
                    error={
                      errorValidation[errKey("final_settlement_value.chit_id")]
                    }
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Lot No"}
                    name={"lot_no"}
                    data={applicantOption}
                    value={removeName(block.lot_no)}
                    onChange={onChange}
                    isSearch
                    error={
                      errorValidation[errKey("final_settlement_value.lot_no")]
                    }
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"Full Name"}
                    name={"full_name"}
                    value={block.full_name}
                    onChange={onChange}
                    size={"small"}
                    errorMessage={
                      errorValidation[
                        errKey("final_settlement_value.full_name")
                      ]
                    }
                    disabled
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"Future Dues"}
                    size={"small"}
                    name={"future_dues"}
                    value={Number(block.future_dues)}
                    onChange={onChange}
                    errorMessage={
                      errorValidation[
                        errKey("final_settlement_value.future_dues")
                      ]
                    }
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DateComponent
                    label={"Termination Date"}
                    name={"termination_date"}
                    value={
                      block.termination_date
                        ? moment(block.termination_date, "DD-MM-YYYY").format(
                            "YYYY-MM-DD",
                          )
                        : ""
                    }
                    disabled
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label={"Remaining Duration"}
                    size={"small"}
                    name={"remaining_duration"}
                    value={Number(block.remaining_duration)}
                    onChange={onChange}
                  />
                </Grid>
                <Grid
                  item
                  xl={6}
                  lg={6}
                  md={6}
                  sm={12}
                  xs={12}
                  sx={{ display: "flex", alignItems: "center", gap: "1.5rem" }}
                >
                  <p
                    style={{
                      fontSize: "14px",
                      color: text_color,
                      fontFamily: font1,
                      fontWeight: 600,
                    }}
                  >
                    Other Settlement
                  </p>
                  <CheckBoxComponent
                    checked={block.other_settlement}
                    name={"other_settlement"}
                    onChange={() => handleOtherSettlementToggle(blockIndex)}
                    checkLabel={""}
                    size={"medium"}
                    disabled={[true]}
                    index={0}
                  />
                </Grid>
                {block.other_settlement === true && (
                  <Grid container paddingLeft={2} spacing={2} paddingTop={2}>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DropDown
                        isLabel
                        isSearch
                        label={"Chit ID"}
                        name={"other_chit_id"}
                        value={block?.other_chit_id}
                        size={"small"}
                        data={getAllChits}
                        onChange={onChange}
                        error={
                          errorValidation[
                            "final_settlement_value.other_chit_id"
                          ]
                        }
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DropDown
                        isLabel
                        label={"Lot No"}
                        data={applicantOption}
                        name={"other_full_name"}
                        value={block?.other_full_name}
                        onChange={onChange}
                        isSearch
                        error={
                          errorValidation[
                            "final_settlement_value.other_full_name"
                          ]
                        }
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Settlement Amount"}
                        name={"other_settlement_amt"}
                        value={Number(block?.other_settlement_amt)}
                        size={"small"}
                        onChange={onChange}
                        number
                        errorMessage={
                          errorValidation[
                            "final_settlement_value.other_full_name"
                          ]
                        }
                      />
                    </Grid>
                  </Grid>
                )}
              </>
            )}
            {finalSelectedSurity === "continuous_property" && (
              <>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label="Number of Charges"
                    size="small"
                    name="no_of_charges"
                    value={Number(block.no_of_charges)}
                    onChange={onChange}
                    number
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <InputComponent
                    isLabel
                    label="Property Holder"
                    size="small"
                    name="property_holder"
                    value={block.property_holder}
                    onChange={onChange}
                    errorMessage={
                      errorValidation[
                        errKey("continuous_property_value.property_holder")
                      ]
                    }
                  />
                </Grid>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label="Property Type"
                    name="property_type"
                    data={local.finalSecurityDrop}
                    value={Helpers.transformString(block.property_type)}
                    onChange={onChange}
                    error={
                      errorValidation[
                        errKey("continuous_property_value.property_type")
                      ]
                    }
                  />
                </Grid>
                <Grid container pl={2} pt={2} spacing={2}>
                  {SuretysetData.map((guaranty, index) => (
                    <Grid
                      container
                      paddingTop={2}
                      spacing={2}
                      key={index}
                      sx={{
                        border: "2px solid #31396c",
                        padding: "10px",
                        margin: " 12px 0px 0px 16px",
                      }}
                    >
                      <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                        <span
                          style={{
                            fontFamily: "Garet",
                            fontSize: "16px",
                            fontWeight: 600,
                            color: "#b1d0e0",
                            position: "relative",
                            top: "-10px",
                            left: "-10px",
                          }}
                        >
                          {" "}
                          {index + 1} .
                        </span>
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          isSearch
                          label={"Chit ID"}
                          size={"small"}
                          data={getAllChits}
                          name={"chit_id"}
                          value={guaranty?.chit_id}
                          onChange={(e) =>
                            onSuretysetChange(index, "chit_id", e.target.value)
                          }
                          error={
                            errorValidation[
                              errKey(
                                `continuous_property_value.charges_datas.${index}.chit_id`,
                              )
                            ]
                          }
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DropDown
                          isLabel
                          label={"Lot No"}
                          data={
                            suretyApplicantOption?.[`${blockIndex}_${index}`] ||
                            []
                          }
                          name={"lot_no"}
                          value={guaranty?.lot_no}
                          onChange={(e) =>
                            onSuretysetChange(index, "lot_no", e.target.value)
                          }
                          isSearch
                          error={
                            errorValidation[
                              errKey(
                                `continuous_property_value.charges_datas.${index}.full_name`,
                              )
                            ]
                          }
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <DateComponent
                          label={"Termination Date"}
                          name={"termination_date"}
                          value={
                            guaranty?.termination_date
                              ? moment(
                                  guaranty?.termination_date,
                                  "DD-MM-YYYY",
                                ).format("YYYY-MM-DD")
                              : ""
                          }
                          disabled
                        />
                      </Grid>
                      <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                        <InputComponent
                          isLabel
                          label={"Future Dues"}
                          size={"small"}
                          name={"future_dues"}
                          value={Number(guaranty?.future_dues)}
                          onChange={(e) =>
                            onSuretysetChange(
                              index,
                              "future_dues",
                              e.target.value,
                            )
                          }
                          number
                          error={
                            errorValidation[
                              errKey(
                                `continuous_property_value.charges_datas.${index}.future_dues`,
                              )
                            ]
                          }
                        />
                      </Grid>
                      <Grid
                        container
                        sx={{
                          paddingTop: "16px",
                          pl: "0.5rem",
                          display: "flex",
                          gap: "1rem",
                        }}
                      >
                        <Grid sx={{ display: "flex", alignItems: "center" }}>
                          <Checkbox
                            name="document_type"
                            value="registered_security_bond"
                            checked={
                              guaranty?.document_type ===
                              "registered_security_bond"
                            }
                            onChange={(e) =>
                              onSuretysetChange(
                                index,
                                "document_type",
                                e.target.value,
                              )
                            }
                            sx={{ color: "white" }}
                          />
                          <p
                            style={{
                              fontSize: "1rem",
                              color: "#b1d0e0",
                              fontWeight: 400,
                            }}
                          >
                            Security Bond Registration
                          </p>
                        </Grid>
                        <Grid
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                          }}
                        >
                          <Checkbox
                            name="document_type"
                            value="mere_deposit"
                            checked={guaranty?.document_type === "mere_deposit"}
                            onChange={(e) =>
                              onSuretysetChange(
                                index,
                                "document_type",
                                e.target.value,
                              )
                            }
                            sx={{ color: "white" }}
                          />
                          <p
                            style={{
                              fontSize: "1rem",
                              color: "#b1d0e0",
                              fontWeight: 400,
                            }}
                          >
                            Mere Deposit
                          </p>
                        </Grid>
                        <Grid
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                          }}
                        >
                          <Checkbox
                            name="document_type"
                            value="registered_memorandum"
                            checked={
                              guaranty?.document_type ===
                              "registered_memorandum"
                            }
                            onChange={(e) =>
                              onSuretysetChange(
                                index,
                                "document_type",
                                e.target.value,
                              )
                            }
                            sx={{ color: "white" }}
                          />
                          <p
                            style={{
                              fontSize: "1rem",
                              color: "#b1d0e0",
                              fontWeight: 400,
                            }}
                          >
                            Memorandum Registration
                          </p>
                        </Grid>
                      </Grid>
                      {errorValidation[
                        errKey(
                          `continuous_property_value.charges_datas.${index}.document_type`,
                        )
                      ] && (
                        <span
                          style={{
                            color: "#f3de05",
                            margin: "5px 20px",
                            letterSpacing: 1.5,
                            fontSize: 10,
                            fontWeight: 600,
                            fontFamily: "Garet",
                            lineHeight: 1,
                          }}
                        >
                          Document Type is Required *
                        </span>
                      )}
                      {guaranty?.document_type === "mere_deposit" && (
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DateComponent
                            label="Document Date"
                            name="document_date"
                            value={guaranty.document_date}
                            onChange={(e) =>
                              onSuretysetChange(
                                index,
                                "document_date",
                                e.target.value,
                              )
                            }
                          />
                          {errorValidation[
                            errKey(
                              `continuous_property_value.charges_datas.${index}.document_date`,
                            )
                          ] && (
                            <span
                              style={{
                                color: "#f3de05",
                                margin: 0,
                                letterSpacing: 1.5,
                                fontSize: 10,
                                fontWeight: 600,
                                fontFamily: "Garet",
                                lineHeight: 1,
                              }}
                            >
                              {
                                errorValidation[
                                  errKey(
                                    `continuous_property_value.charges_datas.${index}.document_date`,
                                  )
                                ]
                              }
                            </span>
                          )}
                        </Grid>
                      )}
                      {(guaranty?.document_type ===
                        "registered_security_bond" ||
                        guaranty?.document_type ===
                          "registered_memorandum") && (
                        <>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <InputComponent
                              isLabel
                              label="Register No"
                              size="small"
                              name="register_no"
                              value={guaranty.register_no}
                              onChange={(e) =>
                                onSuretysetChange(
                                  index,
                                  "register_no",
                                  e.target.value,
                                )
                              }
                              errorMessage={
                                errorValidation[
                                  errKey(
                                    `continuous_property_value.charges_datas.${index}.register_no`,
                                  )
                                ]
                              }
                            />
                          </Grid>
                          <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                            <DateComponent
                              label="Register Date"
                              name="register_date"
                              value={guaranty.register_date}
                              onChange={(e) =>
                                onSuretysetChange(
                                  index,
                                  "register_date",
                                  e.target.value,
                                )
                              }
                            />
                            {errorValidation[
                              errKey(
                                `continuous_property_value.charges_datas.${index}.register_date`,
                              )
                            ] && (
                              <span
                                style={{
                                  color: "#f3de05",
                                  margin: 0,
                                  letterSpacing: 1.5,
                                  fontSize: 10,
                                  fontWeight: 600,
                                  fontFamily: "Garet",
                                  lineHeight: 1,
                                }}
                              >
                                {
                                  errorValidation[
                                    errKey(
                                      `continuous_property_value.charges_datas.${index}.register_date`,
                                    )
                                  ]
                                }
                              </span>
                            )}
                          </Grid>
                        </>
                      )}
                    </Grid>
                  ))}
                </Grid>
              </>
            )}
            {finalSelectedSurity === "others" && (
              <>
                <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                  <DropDown
                    isLabel
                    label={"Others"}
                    data={local.otherstype}
                    name={"other_surety_type"}
                    value={Helpers.transformString(block.other_surety_type)}
                    onChange={onChange}
                    error={errorValidation[errKey("other_surety_type")]}
                  />
                </Grid>

                {block.other_surety_type === "bank_guarantee" && (
                  <>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Bank Name"}
                        name={"bank_name"}
                        value={block.bank_name}
                        onChange={onChange}
                        size={"small"}
                        errorMessage={
                          errorValidation[
                            errKey("bank_guarantee_value.bank_name")
                          ]
                        }
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        name={"bank_guarantee_no"}
                        label={"Bank Guarantee Number"}
                        value={block.bank_guarantee_no}
                        onChange={onChange}
                        size={"small"}
                        errorMessage={
                          errorValidation[
                            errKey("bank_guarantee_value.bank_guarantee_no")
                          ]
                        }
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Bank Guarantee Amount"}
                        name={"bank_guarantee_amt"}
                        value={Number(block.bank_guarantee_amt)}
                        onChange={onChange}
                        size={"small"}
                        errorMessage={
                          errorValidation[
                            errKey("bank_guarantee_value.bank_guarantee_amt")
                          ]
                        }
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DateComponent
                        isLabel
                        label={"Issue Date"}
                        name={"issue_date"}
                        value={block.issue_date}
                        onChange={onChange}
                      />
                      {errorValidation[
                        errKey("bank_guarantee_value.issue_date")
                      ] && (
                        <span
                          style={{
                            color: "#f3de05",
                            margin: 0,
                            letterSpacing: 1.5,
                            fontSize: 10,
                            fontWeight: 600,
                            fontFamily: "Garet",
                            lineHeight: 1,
                          }}
                        >
                          Cheque Issue Date is Required *
                        </span>
                      )}
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DateComponent
                        isLabel
                        label={"Valid Upto"}
                        name={"valid_date"}
                        value={block.valid_date}
                        onChange={onChange}
                      />
                      {errorValidation[
                        errKey("bank_guarantee_value.valid_date")
                      ] && (
                        <span
                          style={{
                            color: "#f3de05",
                            margin: 0,
                            letterSpacing: 1.5,
                            fontSize: 10,
                            fontWeight: 600,
                            fontFamily: "Garet",
                            lineHeight: 1,
                          }}
                        >
                          Cheque Valid Date is Required *
                        </span>
                      )}
                    </Grid>
                  </>
                )}

                {block.other_surety_type === "gold_guarantee" && (
                  <>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Total Weight"}
                        name={"total_weight"}
                        value={block.total_weight}
                        onChange={onChange}
                        size={"small"}
                        errorMessage={
                          errorValidation[
                            errKey("gold_guarantee_value.total_weight")
                          ]
                        }
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Valuation Amount"}
                        name={"valuation_amt"}
                        value={block.valuation_amt}
                        onChange={onChange}
                        percent
                        size={"small"}
                        errorMessage={
                          errorValidation[
                            errKey("gold_guarantee_value.valuation_amt")
                          ]
                        }
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Locker Location"}
                        name={"locker_location"}
                        value={block.locker_location}
                        onChange={onChange}
                        size={"small"}
                        errorMessage={
                          errorValidation[
                            errKey("gold_guarantee_value.locker_location")
                          ]
                        }
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Number of items"}
                        placeholder="Enter number of items"
                        name={"no_of_item"}
                        value={Number(block.no_of_item)}
                        onChange={onChange}
                        size={"small"}
                      />
                    </Grid>
                    {SuretysetData.map((guaranty, index) => (
                      <Grid
                        container
                        paddingTop={2}
                        spacing={2}
                        key={index}
                        sx={{
                          border: "2px solid #31396c",
                          padding: "10px",
                          margin: " 12px 0px 0px 16px",
                        }}
                      >
                        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                          <span
                            style={{
                              fontFamily: "Garet",
                              fontSize: "16px",
                              fontWeight: 600,
                              color: "#b1d0e0",
                              position: "relative",
                              top: "-10px",
                              left: "-10px",
                            }}
                          >
                            {" "}
                            {index + 1} .
                          </span>
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label="Item Name"
                            value={guaranty.item_name}
                            size={"small"}
                            onChange={(e) =>
                              onSuretysetChange(
                                index,
                                "item_name",
                                e.target.value,
                              )
                            }
                            errorMessage={
                              errorValidation[
                                errKey(
                                  `gold_guarantee_value.item_details.${index}.item_name`,
                                )
                              ]
                            }
                          />
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label="Item Weight"
                            value={guaranty.item_weight}
                            size={"small"}
                            onChange={(e) =>
                              onSuretysetChange(
                                index,
                                "item_weight",
                                e.target.value,
                              )
                            }
                            errorMessage={
                              errorValidation[
                                errKey(
                                  `gold_guarantee_value.item_details.${index}.item_weight`,
                                )
                              ]
                            }
                          />
                        </Grid>
                      </Grid>
                    ))}
                  </>
                )}

                {block.other_surety_type === "sip_guarantee" && (
                  <>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Bank Name"}
                        name={"bank_name"}
                        value={block.bank_name}
                        onChange={onChange}
                        size={"small"}
                        errorMessage={
                          errorValidation[
                            errKey("sip_guarantee_value.bank_name")
                          ]
                        }
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DateComponent
                        isLabel
                        label={"Issued Date"}
                        name={"issued_date"}
                        value={block.issued_date}
                        onChange={onChange}
                      />
                      {errorValidation[
                        errKey("sip_guarantee_value.issued_date")
                      ] && (
                        <span
                          style={{
                            color: "#f3de05",
                            margin: 0,
                            letterSpacing: 1.5,
                            fontSize: 10,
                            fontWeight: 600,
                            fontFamily: "Garet",
                            lineHeight: 1,
                          }}
                        >
                          Issued Date is Required *
                        </span>
                      )}
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DateComponent
                        isLabel
                        label={"Valid Upto"}
                        name={"valid_date"}
                        value={block.valid_date}
                        onChange={onChange}
                      />
                      {errorValidation[
                        errKey("sip_guarantee_value.valid_date")
                      ] && (
                        <span
                          style={{
                            color: "#f3de05",
                            margin: 0,
                            letterSpacing: 1.5,
                            fontSize: 10,
                            fontWeight: 600,
                            fontFamily: "Garet",
                            lineHeight: 1,
                          }}
                        >
                          Valid Date is Required *
                        </span>
                      )}
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Prize Amount"}
                        name={"prize_amount"}
                        value={Number(block.prize_amount)}
                        onChange={onChange}
                        size={"small"}
                        number
                        errorMessage={
                          errorValidation[
                            errKey("sip_guarantee_value.prize_amount")
                          ]
                        }
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Guarantee Amount"}
                        name={"guarantee_amount"}
                        value={Number(block.guarantee_amount)}
                        onChange={onChange}
                        size={"small"}
                        number
                        errorMessage={
                          errorValidation[
                            errKey("sip_guarantee_value.guarantee_amount")
                          ]
                        }
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Guarantee Number"}
                        name={"guarantee_no"}
                        value={block.guarantee_no}
                        onChange={onChange}
                        size={"small"}
                        errorMessage={
                          errorValidation[
                            errKey("sip_guarantee_value.guarantee_no")
                          ]
                        }
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Number of split guarantee"}
                        placeholder="Enter number of guarantee"
                        name={"no_of_split_guarantee"}
                        value={Number(block.no_of_split_guarantee)}
                        onChange={onChange}
                        size={"small"}
                      />
                    </Grid>
                    {SuretysetData.map((guaranty, index) => (
                      <Grid
                        container
                        paddingTop={2}
                        spacing={2}
                        key={index}
                        sx={{
                          border: "2px solid #31396c",
                          padding: "10px",
                          margin: " 12px 0px 0px 16px",
                        }}
                      >
                        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                          <span
                            style={{
                              fontFamily: "Garet",
                              fontSize: "16px",
                              fontWeight: 600,
                              color: "#b1d0e0",
                              position: "relative",
                              top: "-10px",
                              left: "-10px",
                            }}
                          >
                            {" "}
                            {index + 1} .
                          </span>
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label="Guarantee Number"
                            value={guaranty.split_guarantee_no}
                            size={"small"}
                            onChange={(e) =>
                              onSuretysetChange(
                                index,
                                "split_guarantee_no",
                                e.target.value,
                              )
                            }
                            errorMessage={
                              errorValidation[
                                errKey(
                                  `sip_guarantee_value.split_guarantee_details.${index}.split_guarantee_no`,
                                )
                              ]
                            }
                          />
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label="Amount"
                            value={guaranty.split_amt}
                            size={"small"}
                            onChange={(e) =>
                              onSuretysetChange(
                                index,
                                "split_amt",
                                e.target.value,
                              )
                            }
                            errorMessage={
                              errorValidation[
                                errKey(
                                  `sip_guarantee_value.split_guarantee_details.${index}.split_amt`,
                                )
                              ]
                            }
                          />
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label="Maturity Amount"
                            value={guaranty.maturity_amt}
                            size={"small"}
                            onChange={(e) =>
                              onSuretysetChange(
                                index,
                                "maturity_amt",
                                e.target.value,
                              )
                            }
                            errorMessage={
                              errorValidation[
                                errKey(
                                  `sip_guarantee_value.split_guarantee_details.${index}.maturity_amt`,
                                )
                              ]
                            }
                          />
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DateComponent
                            label="Date Of Maturity"
                            value={guaranty.maturity_date}
                            onChange={(e) =>
                              onSuretysetChange(
                                index,
                                "maturity_date",
                                e.target.value,
                              )
                            }
                          />
                          {errorValidation[
                            errKey(
                              `sip_guarantee_value.split_guarantee_details.${index}.maturity_date`,
                            )
                          ] && (
                            <span
                              style={{
                                color: "#f3de05",
                                margin: 0,
                                letterSpacing: 1.5,
                                fontSize: 10,
                                fontWeight: 600,
                                fontFamily: "Garet",
                                lineHeight: 1,
                              }}
                            >
                              Maturity Date is Required *
                            </span>
                          )}
                        </Grid>
                      </Grid>
                    ))}
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Amount Paid to Subscriber"}
                        name={"amt_paid_to_sub"}
                        value={Number(block.amt_paid_to_sub)}
                        onChange={onChange}
                        size={"small"}
                        number
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Separate Deposit Amount"}
                        name={"sep_deposit_amt"}
                        value={Number(block.sep_deposit_amt)}
                        onChange={onChange}
                        size={"small"}
                        number
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Separate Deposit Number"}
                        name={"sep_deposit_no"}
                        value={block.sep_deposit_no}
                        onChange={onChange}
                        size={"small"}
                        number
                        errorMessage={
                          errorValidation[
                            errKey("sip_guarantee_value.sep_deposit_no")
                          ]
                        }
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Separate Maturity Amount"}
                        name={"sep_maturity_amt"}
                        value={Number(block.sep_maturity_amt)}
                        onChange={onChange}
                        size={"small"}
                        number
                      />
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <DateComponent
                        label="Separate deposite Maturity Date"
                        name={"sep_deposit_maturity_date"}
                        value={block.sep_deposit_maturity_date}
                        onChange={onChange}
                      />
                      {errorValidation[
                        errKey("sip_guarantee_value.sep_deposit_maturity_date")
                      ] && (
                        <span
                          style={{
                            color: "#f3de05",
                            margin: 0,
                            letterSpacing: 1.5,
                            fontSize: 10,
                            fontWeight: 600,
                            fontFamily: "Garet",
                            lineHeight: 1,
                          }}
                        >
                          Deposit Maturity Date is Required *
                        </span>
                      )}
                    </Grid>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Interest Rate"}
                        name={"interest_rate"}
                        value={block.interest_rate}
                        onChange={onChange}
                        size={"small"}
                        percent
                      />
                    </Grid>
                  </>
                )}

                {block.other_surety_type === "lic_policy" && (
                  <>
                    <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                      <InputComponent
                        isLabel
                        label={"Number Of Policies"}
                        name={"no_of_policy"}
                        value={Number(block.no_of_policy)}
                        onChange={onChange}
                        size={"small"}
                      />
                    </Grid>
                    {SuretysetData.map((policy, index) => (
                      <Grid
                        container
                        paddingTop={2}
                        spacing={2}
                        key={index}
                        sx={{
                          border: "2px solid #31396c",
                          padding: "10px",
                          margin: " 12px 0px 0px 16px",
                        }}
                      >
                        <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
                          <span
                            style={{
                              fontFamily: "Garet",
                              fontSize: "16px",
                              fontWeight: 600,
                              color: "#b1d0e0",
                              position: "relative",
                              top: "-10px",
                              left: "-10px",
                            }}
                          >
                            {" "}
                            {index + 1} .
                          </span>
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label="Policy Holder Name"
                            value={policy.policy_holder_name}
                            size={"small"}
                            onChange={(e) =>
                              onSuretysetChange(
                                index,
                                "policy_holder_name",
                                e.target.value,
                              )
                            }
                            errorMessage={
                              errorValidation[
                                errKey(
                                  `lic_policy_value.policy_details.${index}.policy_holder_name`,
                                )
                              ]
                            }
                          />
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label="Policy Number"
                            value={policy.policy_no}
                            size={"small"}
                            onChange={(e) =>
                              onSuretysetChange(
                                index,
                                "policy_no",
                                e.target.value,
                              )
                            }
                            errorMessage={
                              errorValidation[
                                errKey(
                                  `lic_policy_value.policy_details.${index}.policy_no`,
                                )
                              ]
                            }
                          />
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label="Registration Number"
                            value={policy.policy_registration_no}
                            size={"small"}
                            onChange={(e) =>
                              onSuretysetChange(
                                index,
                                "policy_registration_no",
                                e.target.value,
                              )
                            }
                            errorMessage={
                              errorValidation[
                                errKey(
                                  `lic_policy_value.policy_details.${index}.policy_registration_no`,
                                )
                              ]
                            }
                          />
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <DateComponent
                            label="Registration Date"
                            value={policy.registration_date}
                            onChange={(e) =>
                              onSuretysetChange(
                                index,
                                "registration_date",
                                e.target.value,
                              )
                            }
                          />
                          {errorValidation[
                            errKey(
                              `lic_policy_value.policy_details.${index}.registration_date`,
                            )
                          ] && (
                            <span
                              style={{
                                color: "#f3de05",
                                margin: 0,
                                letterSpacing: 1.5,
                                fontSize: 10,
                                fontWeight: 600,
                                fontFamily: "Garet",
                                lineHeight: 1,
                              }}
                            >
                              Registration Date is Required *
                            </span>
                          )}
                        </Grid>
                        <Grid item xl={6} lg={6} md={6} sm={12} xs={12}>
                          <InputComponent
                            isLabel
                            label="Surrounder Value"
                            value={policy.surrender_value}
                            size={"small"}
                            onChange={(e) =>
                              onSuretysetChange(
                                index,
                                "surrender_value",
                                e.target.value,
                              )
                            }
                            errorMessage={
                              errorValidation[
                                errKey(
                                  `lic_policy_value.policy_details.${index}.surrender_value`,
                                )
                              ]
                            }
                          />
                        </Grid>
                      </Grid>
                    ))}
                  </>
                )}
              </>
            )}
          </Grid>
        );
      })}
      <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
        <TouchButton
          text={"+ Add Surety"}
          onClick={addSuretyBlock}
          size="small"
          touchStyle={{ padding: "6px 16px", borderStyle: "dashed" }}
        />
      </Grid>
      <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
        <TextAreaComponent
          isLabel
          textAreaLabel={"Final Surety Comment"}
          name={"final_surety_comment"}
          value={finalSuretyComment.final_surety_comment}
          onChange={handleFinalSuretyComment}
          size={"small"}
          style={{ height: "100px" }}
          error={
            suretyComments.some((key) => errorValidation[key])
              ? "Final surety comment is required*"
              : ""
          }
        />
      </Grid>
      <Grid item xl={12} lg={12} md={12} sm={12} xs={12}>
        <TouchButton
          text={"Save"}
          variant="contained"
          success
          onClick={handleFinalSuretySave}
          size="small"
          touchStyle={{ padding: "6px 16px" }}
        />
      </Grid>
    </>
  );
}
