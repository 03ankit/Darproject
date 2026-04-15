import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Calendar } from "react-native-calendars";
import { colors } from "../constants/colors";
import { fonts } from "../constants/fonts";

const DatePicker = ({ data, setData, onBack, onContinue }) => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  // 🔥 HANDLE DATE SELECT
  const onDayPress = (day) => {
    if (!startDate) {
      setStartDate(day.dateString);
    } else if (!endDate) {
      setEndDate(day.dateString);
    } else {
      setStartDate(day.dateString);
      setEndDate(null);
    }
  };

  // 🔥 MARK RANGE
  const getMarkedDates = () => {
    let marked = {};

    if (startDate) {
      marked[startDate] = {
        startingDay: true,
        color: colors.primary,
        textColor: "white",
      };
    }

    if (endDate) {
      marked[endDate] = {
        endingDay: true,
        color: colors.primary,
        textColor: "white",
      };

      // fill range
      let start = new Date(startDate);
      let end = new Date(endDate);

      while (start < end) {
        let d = start.toISOString().split("T")[0];
        marked[d] = {
          color: colors.primary + "33",
          textColor: colors.black,
        };
        start.setDate(start.getDate() + 1);
      }
    }

    return marked;
  };

  const handleContinue = () => {
    setData({
      ...data,
      date: startDate && endDate
        ? `${startDate} to ${endDate}`
        : startDate,
    });
    onContinue();
  };

  return (
    <View style={{ flex: 1 }}>

      {/* HEADER */}
      <Text style={styles.header}>Choose reservation date</Text>

      {/* CALENDAR */}
      <Calendar
        markingType={"period"}
        markedDates={getMarkedDates()}
        onDayPress={onDayPress}
        minDate={new Date().toISOString().split("T")[0]}
        futureScrollRange={60}   // 🔥 5 years
        pastScrollRange={0}
        theme={{
          todayTextColor: colors.primary,
          arrowColor: colors.primary,
          monthTextColor: colors.black,
          textMonthFontFamily: fonts.bold,
          textDayFontFamily: fonts.regular,
        }}
      />

      {/* BUTTONS */}
      <View style={styles.bottom}>
        <TouchableOpacity style={styles.resetBtn}>
          <Text style={styles.resetText}>Reset</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.continueBtn} onPress={handleContinue}>
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default DatePicker;
const styles = StyleSheet.create({
  header: {
    fontSize: 20,
    fontFamily: fonts.bold,
    margin: 15,
  },

  bottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
  },

  resetBtn: {
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 30,
    padding: 12,
    width: 120,
    alignItems: "center",
  },

  resetText: {
    color: colors.primary,
  },

  continueBtn: {
    backgroundColor: colors.primary,
    borderRadius: 30,
    padding: 12,
    width: 120,
    alignItems: "center",
  },

  continueText: {
    color: colors.secondary,
  },
});