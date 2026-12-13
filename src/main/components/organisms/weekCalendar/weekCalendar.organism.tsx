import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { styles } from "./weekCalendar.styles";

const WEEKDAY_LABELS = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];

type WeekCalendarProps = {
  selectedDate: string;
  appointmentDates?: string[];
  onDateChange: (date: string) => void;
};

const parseDate = (date: string) => {
  const [year, month, day] = date.split("-").map(Number);

  return new Date(year, month - 1, day, 12);
};

const addDays = (date: Date, days: number) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);

  return result;
};

const toDateKey = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const formatMonthLabel = (date: Date) => {
  const label = date.toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  });

  return label.charAt(0).toUpperCase() + label.slice(1);
};

const WeekCalendar = ({
  selectedDate,
  appointmentDates = [],
  onDateChange,
}: WeekCalendarProps) => {
  const selected = parseDate(selectedDate);
  const [isMonthOpen, setIsMonthOpen] = useState(false);
  const [visibleMonth, setVisibleMonth] = useState(
    () => new Date(selected.getFullYear(), selected.getMonth(), 1, 12),
  );
  const weekStart = addDays(selected, -selected.getDay());
  const week = Array.from({ length: 7 }, (_, index) =>
    addDays(weekStart, index),
  );
  const formattedMonthLabel = formatMonthLabel(
    isMonthOpen ? visibleMonth : selected,
  );
  const appointmentDateSet = new Set(appointmentDates);

  const firstDayOfMonth = new Date(
    visibleMonth.getFullYear(),
    visibleMonth.getMonth(),
    1,
    12,
  );
  const daysInMonth = new Date(
    visibleMonth.getFullYear(),
    visibleMonth.getMonth() + 1,
    0,
    12,
  ).getDate();
  const leadingEmptyDays = firstDayOfMonth.getDay();
  const populatedCellCount = leadingEmptyDays + daysInMonth;
  const trailingEmptyDays = (7 - (populatedCellCount % 7)) % 7;
  const monthCells = Array.from(
    { length: populatedCellCount + trailingEmptyDays },
    (_, index) => {
      const day = index - leadingEmptyDays + 1;

      if (day < 1 || day > daysInMonth) {
        return null;
      }

      return new Date(
        visibleMonth.getFullYear(),
        visibleMonth.getMonth(),
        day,
        12,
      );
    },
  );

  const changeWeek = (amount: number) => {
    onDateChange(toDateKey(addDays(selected, amount * 7)));
  };

  const changeMonth = (amount: number) => {
    setVisibleMonth(
      (current) =>
        new Date(current.getFullYear(), current.getMonth() + amount, 1, 12),
    );
  };

  const toggleMonth = () => {
    if (!isMonthOpen) {
      setVisibleMonth(
        new Date(selected.getFullYear(), selected.getMonth(), 1, 12),
      );
    }

    setIsMonthOpen((current) => !current);
  };

  const selectMonthDate = (date: Date) => {
    onDateChange(toDateKey(date));
    setIsMonthOpen(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.navigation}>
        <Pressable
          accessibilityLabel={isMonthOpen ? "Mês anterior" : "Semana anterior"}
          accessibilityRole="button"
          hitSlop={12}
          onPress={() => (isMonthOpen ? changeMonth(-1) : changeWeek(-1))}
        >
          <Ionicons name="chevron-back" size={28} style={styles.icon} />
        </Pressable>

        <Pressable
          accessibilityLabel={
            isMonthOpen ? "Fechar calendário mensal" : "Abrir calendário mensal"
          }
          accessibilityRole="button"
          accessibilityState={{ expanded: isMonthOpen }}
          hitSlop={8}
          onPress={toggleMonth}
          style={styles.monthContainer}
        >
          <Text style={styles.month}>{formattedMonthLabel}</Text>
          <Ionicons
            name={isMonthOpen ? "chevron-up" : "chevron-down"}
            size={22}
            style={styles.icon}
          />
        </Pressable>

        <Pressable
          accessibilityLabel={isMonthOpen ? "Próximo mês" : "Próxima semana"}
          accessibilityRole="button"
          hitSlop={12}
          onPress={() => (isMonthOpen ? changeMonth(1) : changeWeek(1))}
        >
          <Ionicons name="chevron-forward" size={28} style={styles.icon} />
        </Pressable>
      </View>

      {isMonthOpen ? (
        <View style={styles.monthCalendar}>
          <View style={styles.monthWeekdays}>
            {WEEKDAY_LABELS.map((weekday) => (
              <Text key={weekday} style={styles.monthWeekday}>
                {weekday}
              </Text>
            ))}
          </View>

          <View style={styles.monthGrid}>
            {monthCells.map((date, index) => {
              if (!date) {
                return <View key={`empty-${index}`} style={styles.monthDay} />;
              }

              const dateKey = toDateKey(date);
              const isSelected = dateKey === selectedDate;
              const hasAppointment = appointmentDateSet.has(dateKey);

              return (
                <Pressable
                  accessibilityLabel={`${date.getDate()} de ${formatMonthLabel(date)}`}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                  key={dateKey}
                  onPress={() => selectMonthDate(date)}
                  style={styles.monthDay}
                >
                  <View
                    style={[
                      styles.monthDateContainer,
                      isSelected && styles.selectedDateContainer,
                    ]}
                  >
                    <Text style={styles.monthDate}>{date.getDate()}</Text>
                  </View>
                  <View
                    style={[
                      styles.monthIndicator,
                      hasAppointment && styles.activeIndicator,
                    ]}
                  />
                </Pressable>
              );
            })}
          </View>
        </View>
      ) : (
        <View style={styles.week}>
          {week.map((date, index) => {
            const dateKey = toDateKey(date);
            const isSelected = dateKey === selectedDate;
            const hasAppointment = appointmentDateSet.has(dateKey);

            return (
              <Pressable
                accessibilityLabel={`${WEEKDAY_LABELS[index]}, ${date.getDate()}`}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                key={dateKey}
                onPress={() => onDateChange(dateKey)}
                style={styles.day}
              >
                <Text style={styles.weekday}>{WEEKDAY_LABELS[index]}</Text>
                <View
                  style={[
                    styles.dateContainer,
                    isSelected && styles.selectedDateContainer,
                  ]}
                >
                  <Text style={styles.date}>{date.getDate()}</Text>
                </View>
                <View
                  style={[
                    styles.indicator,
                    hasAppointment && styles.activeIndicator,
                  ]}
                />
              </Pressable>
            );
          })}
        </View>
      )}
    </View>
  );
};

export default WeekCalendar;
