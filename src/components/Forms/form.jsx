"use client";
import {
  setActiveTab,
  setTripType,
  setActiveField,
  setSuggestions,
  updateForm,
} from "../../app/redux/slices/bookingSlice";
import { useDispatch, useSelector } from "react-redux";

import styles from "./style.module.css";
import { fetchCities } from "../../../lib/geoapify";
import { useCallback } from "react";

export default function Form() {
  const dispatch = useDispatch();

  const { activeTab, tripType, suggestions, activeField, formData } =
    useSelector((state) => state.booking);

  const handleChange = useCallback(async (e) => {
    const { name, value } = e.target;

    dispatch(updateForm({ name, value }));

    const locationFields = ["from", "to", "returnFrom", "returnTo"];

    if (locationFields.includes(name) && value.length > 2) {
      dispatch(setActiveField(name));
      const data = await fetchCities(value);
      dispatch(setSuggestions(data));
    } else {
      dispatch(setSuggestions([]));
    }
  }, [dispatch]);

  return (
    <div className={styles.formBox}>
      {/* TABS */}
      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${
            activeTab === "Outstation" ? styles.activeTab : ""
          }`}
          onClick={() => dispatch(setActiveTab("Outstation"))}
        >
          Outstation
        </button>

        <button
          className={`${styles.tab} ${
            activeTab === "Local" ? styles.activeTab : ""
          }`}
          onClick={() => dispatch(setActiveTab("Local"))}
        >
          Local
        </button>

        <button
          className={`${styles.tab} ${
            activeTab === "Airport" ? styles.activeTab : ""
          }`}
          onClick={() => dispatch(setActiveTab("Airport"))}
        >
          Airport
        </button>
      </div>

      {/* TRIP TYPE */}
      <div className={styles.tripType}>
        <label className={tripType === "oneway" ? styles.activeRadio : ""}>
          <input
            type="radio"
            name="trip"
            checked={tripType === "oneway"}
            onChange={() => dispatch(setTripType("oneway"))}
          />
          One Way
        </label>

        <label className={tripType === "round" ? styles.activeRadio : ""}>
          <input
            type="radio"
            name="trip"
            checked={tripType === "round"}
            onChange={() => dispatch(setTripType("round"))}
          />
          Round Trip
        </label>
      </div>

      {/* INPUTS */}
      <div className={styles.grid}>
        {["from", "to", "returnFrom", "returnTo"].map((field, idx) => {
          const labelMap = {
            from: "FROM",
            to: "TO",
            returnFrom: "Return FROM",
            returnTo: "Return TO",
          };

          if (tripType === "oneway" && idx > 1) return null;

          return (
            <div className={styles.field} key={field}>
              <label>{labelMap[field]}</label>
              <input
                name={field}
                value={formData[field]}
                onChange={handleChange}
                placeholder="Input Text"
                onFocus={() => dispatch(setActiveField(field))}
                onBlur={() => dispatch(setActiveField(""))}
              />

              {activeField === field && suggestions.length > 0 && (
                <div className={styles.dropdown}>
                  {suggestions.map((item, i) => (
                    <div
                      key={i}
                      className={styles.dropdownItem}
                      onMouseDown={() => {
                        dispatch(
                          updateForm({
                            name: field,
                            value:
                              item.properties.city ||
                              item.properties.formatted,
                          })
                        );
                        dispatch(setSuggestions([]));
                      }}
                    >
                      {item.properties.formatted}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        <div className={styles.field}>
          <label>Pickup Date</label>
          <input
            type="date"
            name="pickupDate"
            value={formData.pickupDate}
            onChange={handleChange}
          />
        </div>

        <div className={styles.field}>
          <label>Return Date</label>
          <input
            type="date"
            name="returnDate"
            value={formData.returnDate}
            onChange={handleChange}
          />
        </div>

        {tripType !== "oneway" && (
          <div className={styles.field}>
            <label>Pickup Time</label>
            <input
              type="time"
              name="pickupTime"
              value={formData.pickupTime}
              onChange={handleChange}
            />
          </div>
        )}
      </div>

      <button className={styles.btn}>EXPLORE CABS</button>
    </div>
  );
}