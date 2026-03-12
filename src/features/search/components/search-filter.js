import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTranslation } from 'react-i18next';
import { material, systemWeights } from 'react-native-typography';
import { BottomSheet, Icon, useTheme } from '@rneui/themed';

import { EVENT_TYPE } from '@src/constants/action';
import { useIsMobileDevice } from '@src/hooks/use-is-mobile-device';

import { globalTextStyles } from '@src/utils/global-text-styles';

const SELECT_KEY = {
  ORDER: 'order',
  TYPE: 'type',
};

const OptionIcon = ({ option, isSelected, styles, theme }) => {
  return (
    <View
      style={[styles.optionIconBox, isSelected && styles.optionIconBoxSelected]}
    >
      <Icon
        name={option?.iconName}
        type={option?.iconType}
        size={20}
        color={
          option?.iconColor ||
          (isSelected ? theme.colors.brandHover : styles.optionIcon.color)
        }
      />
    </View>
  );
};

const SelectField = ({
  prefix,
  value,
  iconName,
  iconType,
  iconColor,
  iconSize,
  isOpen,
  isSelected,
  onPress,
  chevronSize,
  styles,
  theme,
  isPending = false,
}) => (
  <View style={styles.selectFieldWrapper}>
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${prefix}: ${value}`}
      style={styles.selectPressable}
      disabled={isPending}
    >
      {({ pressed }) => (
        <View
          style={[
            styles.selectField,
            (isOpen || isSelected) && styles.selectFieldActive,
            pressed && styles.selectFieldPressed,
          ]}
        >
          <View style={styles.selectFieldContent}>
            <View style={styles.selectTextBlock}>
              <Text style={styles.selectPrefix} numberOfLines={1}>
                {prefix}
              </Text>

              <View style={styles.selectValueRow}>
                <Icon
                  name={iconName}
                  type={iconType}
                  size={iconSize}
                  color={
                    iconColor ||
                    (isOpen || isSelected
                      ? theme.colors.brandHover
                      : styles.selectIcon.color)
                  }
                />

                <Text style={styles.selectValue} numberOfLines={1}>
                  {value}
                </Text>
              </View>
            </View>

            <View
              style={[
                styles.selectChevronWrap,
                (isOpen || isSelected) && styles.selectChevronWrapActive,
              ]}
            >
              <Icon
                name={isOpen ? 'chevron-up' : 'chevron-down'}
                type="feather"
                size={chevronSize}
                color={
                  isOpen || isSelected
                    ? styles.selectChevronActive.color
                    : styles.selectChevron.color
                }
              />
            </View>
          </View>
        </View>
      )}
    </Pressable>
  </View>
);

export const SearchFilter = ({
  order,
  onOrderChange,
  gameType = EVENT_TYPE.all,
  onGameTypeChange,
  activeSelect,
  setActiveSelect,
  onOpenSelect,
  isPending,
}) => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const { isMobileDevice } = useIsMobileDevice();

  const styles = useMemo(
    () => createStyles({ theme, isMobileDevice }),
    [isMobileDevice, theme],
  );

  const selectIconSize = isMobileDevice ? 12 : 14;
  const chevronSize = isMobileDevice ? 14 : 16;

  const orderOptions = useMemo(
    () => [
      {
        value: 'desc',
        label: t('searchScreen.sortDescending'),
        compactLabel: t('searchScreen.sortDescendingCompact'),
        description: t('searchScreen.sortDescendingDescription'),
        iconName: 'sort-descending',
        iconType: 'material-community',
      },
      {
        value: 'asc',
        label: t('searchScreen.sortAscending'),
        compactLabel: t('searchScreen.sortAscendingCompact'),
        description: t('searchScreen.sortAscendingDescription'),
        iconName: 'sort-ascending',
        iconType: 'material-community',
      },
    ],
    [t],
  );

  const gameTypeOptions = useMemo(
    () => [
      {
        value: EVENT_TYPE.all,
        label: t('searchScreen.gameTypeAll'),
        compactLabel: t('searchScreen.gameTypeAllCompact'),
        description: t('searchScreen.gameTypeAllDescription'),
        iconName: 'view-grid-outline',
        iconType: 'material-community',
      },
      {
        value: EVENT_TYPE.live,
        label: t('searchScreen.gameTypeLive'),
        compactLabel: t('searchScreen.gameTypeLiveCompact'),
        description: t('searchScreen.gameTypeLiveDescription'),
        iconName: 'broadcast',
        iconType: 'material-community',
        iconColor: '#ff4d5e',
      },
      {
        value: EVENT_TYPE.upcoming,
        label: t('searchScreen.gameTypeUpcoming'),
        compactLabel: t('searchScreen.gameTypeUpcomingCompact'),
        description: t('searchScreen.gameTypeUpcomingDescription'),
        iconName: 'calendar-plus',
        iconType: 'material-community',
      },
      {
        value: EVENT_TYPE.past,
        label: t('searchScreen.gameTypePast'),
        compactLabel: t('searchScreen.gameTypePastCompact'),
        description: t('searchScreen.gameTypePastDescription'),
        iconName: 'history',
        iconType: 'material-community',
      },
    ],
    [t],
  );

  const selectedOrder =
    orderOptions.find(option => option.value === order) || orderOptions[0];

  const selectedGameType =
    gameTypeOptions.find(option => option.value === gameType) ||
    gameTypeOptions[0];

  const isOrderOpen = activeSelect === SELECT_KEY.ORDER;
  const isTypeOpen = activeSelect === SELECT_KEY.TYPE;

  const activeOptions = isOrderOpen ? orderOptions : gameTypeOptions;
  const selectedValue = isOrderOpen
    ? selectedOrder?.value
    : selectedGameType?.value;

  const getDisplayLabel = option =>
    isMobileDevice ? option?.compactLabel || option?.label : option?.label;

  const handleOpenSelect = key => {
    if (onOpenSelect) {
      onOpenSelect(key);
      return;
    }

    setActiveSelect(current => (current === key ? null : key));
  };

  const handleCloseSelect = () => {
    setActiveSelect(null);
  };

  const handleSelectOption = value => {
    if (isPending || value === selectedValue) {
      handleCloseSelect();
      return;
    }

    handleCloseSelect();

    // requestAnimationFrame(() => {
    //   if (isOrderOpen) {
    //     onOrderChange(value);
    //   } else if (isTypeOpen) {
    //     onGameTypeChange(value);
    //   }
    // });

    if (isOrderOpen) {
      onOrderChange(value);
    } else if (isTypeOpen) {
      onGameTypeChange(value);
    }
  };

  const sheetTitle = isOrderOpen
    ? t('searchScreen.chooseOrder')
    : t('searchScreen.chooseGameType');

  return (
    <View style={styles.container}>
      <View style={styles.selectRow}>
        <View style={styles.selectItem}>
          <SelectField
            prefix={t('searchScreen.orderLabel')}
            value={getDisplayLabel(selectedOrder)}
            iconName={selectedOrder?.iconName}
            iconType={selectedOrder?.iconType}
            iconSize={selectIconSize}
            isOpen={isOrderOpen}
            isSelected={order !== 'desc'}
            onPress={() => handleOpenSelect(SELECT_KEY.ORDER)}
            chevronSize={chevronSize}
            styles={styles}
            theme={theme}
            isPending={isPending}
          />
        </View>
        <View style={styles.selectItem}>
          <SelectField
            prefix={t('searchScreen.gameTypeLabel')}
            value={getDisplayLabel(selectedGameType)}
            iconName={selectedGameType?.iconName}
            iconType={selectedGameType?.iconType}
            iconSize={selectIconSize}
            isOpen={isTypeOpen}
            isSelected={gameType !== EVENT_TYPE.all}
            onPress={() => handleOpenSelect(SELECT_KEY.TYPE)}
            chevronSize={chevronSize}
            styles={styles}
            theme={theme}
            isPending={isPending}
          />
        </View>
      </View>

      {activeSelect !== null ? (
        <BottomSheet
          // key={`bottom-sheet-${activeSelect}- ${Date.now()}`}
          isVisible
          onBackdropPress={handleCloseSelect}
          backdropStyle={styles.sheetBackdrop}
        >
          <View
            key={`sheet-container-${activeSelect}`}
            style={styles.sheetContainer}
          >
            <View style={styles.sheetHeader}>
              <View style={styles.sheetHandle} />

              <View style={styles.sheetHeaderRow}>
                <Text style={styles.sheetTitle}>{sheetTitle}</Text>

                <Pressable
                  onPress={handleCloseSelect}
                  accessibilityRole="button"
                  accessibilityLabel={t('shared.cancel')}
                  style={({ pressed }) => [
                    styles.sheetCloseButton,
                    pressed && styles.sheetCloseButtonPressed,
                  ]}
                >
                  <Icon
                    name="x"
                    type="feather"
                    size={16}
                    color={styles.sheetCloseIcon.color}
                  />
                </Pressable>
              </View>
            </View>

            <View key={`option-list-${activeSelect}`} style={styles.optionList}>
              {activeOptions.map(option => {
                const isSelected = option?.value === selectedValue;

                return (
                  <Pressable
                    key={`${activeSelect}-${option?.value}`}
                    onPress={() => handleSelectOption(option?.value)}
                    accessibilityRole="button"
                    accessibilityState={{ selected: isSelected }}
                    disabled={isPending}
                    style={({ pressed }) => [
                      styles.optionRow,
                      isSelected && styles.optionRowSelected,
                      pressed && styles.optionRowPressed,
                      isPending && styles.optionRowDisabled,
                    ]}
                  >
                    {isSelected ? <View style={styles.optionAccent} /> : null}

                    <View style={styles.optionMain}>
                      <View style={styles.optionContent}>
                        <OptionIcon
                          option={option}
                          isSelected={isSelected}
                          styles={styles}
                          theme={theme}
                        />

                        <View style={styles.optionTextBlock}>
                          <Text
                            style={[
                              styles.optionLabel,
                              isSelected && styles.optionLabelSelected,
                            ]}
                          >
                            {option?.label}
                          </Text>

                          {option?.description ? (
                            <Text
                              style={[
                                styles.optionDescription,
                                isSelected && styles.optionDescriptionSelected,
                              ]}
                              numberOfLines={1}
                            >
                              {option?.description}
                            </Text>
                          ) : null}
                        </View>
                      </View>

                      <View style={styles.optionIndicator}>
                        {isSelected ? (
                          <View style={styles.selectedCheck}>
                            <Icon
                              name="check"
                              type="feather"
                              size={14}
                              color={theme.colors.background}
                            />
                          </View>
                        ) : (
                          <View style={styles.unselectedCheck} />
                        )}
                      </View>
                    </View>
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.sheetFooterHandle} />
          </View>
        </BottomSheet>
      ) : null}
    </View>
  );
};

const createStyles = ({ theme, isMobileDevice }) => {
  const surfaceTint = `${theme.colors.white}14`;
  const borderTint = `${theme.colors.white}22`;
  const cardTint = `${theme.colors.white}08`;
  const selectedTint = `${theme.colors.brandHover}12`;

  return StyleSheet.create({
    container: {
      width: '100%',
    },
    selectRow: {
      width: '100%',
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
    },
    selectItem: {
      flex: 1,
      minWidth: 0,
    },
    selectFieldWrapper: {
      flex: 1,
      width: '100%',
      minWidth: 0,
    },
    selectPressable: {
      width: '100%',
      alignSelf: 'stretch',
    },
    selectField: {
      width: '100%',
      minWidth: 0,
      minHeight: 56,
      borderRadius: theme.spacing.md,
      backgroundColor: surfaceTint,
      borderWidth: 1,
      borderColor: borderTint,

      paddingHorizontal: isMobileDevice ? theme.spacing.md : theme.spacing.lg,
      paddingVertical: theme.spacing.md + theme.spacing.xs,
    },
    selectFieldActive: {
      backgroundColor: `${theme.colors.white}18`,
      borderColor: `${theme.colors.brandHover}52`,
      shadowColor: theme.colors.brandHover,
      shadowOpacity: 0.12,
      shadowRadius: 14,
      shadowOffset: {
        width: 0,
        height: 6,
      },
    },
    selectFieldPressed: {
      opacity: 0.96,
    },
    selectFieldContent: {
      flex: 1,
      width: '100%',
      minWidth: 0,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: theme.spacing.sm,
    },
    selectTextBlock: {
      flex: 1,
      minWidth: 0,
      gap: 0,
    },
    selectPrefix: {
      ...material.caption,
      fontSize: 8, // HARD CODE VALUE DONT CHANGE
      ...globalTextStyles,
      color: `${theme.colors.white}A8`,

      lineHeight: isMobileDevice ? 12 : 14,
      letterSpacing: 0.7,
      textTransform: 'uppercase',
      flexShrink: 1,
    },
    selectValueRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.xs + 2,
      minWidth: 0,
    },
    selectIcon: {
      color: theme.colors.grey,
    },
    selectValue: {
      ...material.body2,
      ...globalTextStyles,
      color: theme.colors.white,
      lineHeight: isMobileDevice ? 20 : 22,
      includeFontPadding: false,
      flexShrink: 1,
    },
    selectChevronWrap: {
      width: 28,
      height: 28,
      borderRadius: 999,
      backgroundColor: `${theme.colors.white}08`,
      borderWidth: 1,
      borderColor: `${theme.colors.white}12`,
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    },
    selectChevronWrapActive: {
      backgroundColor: `${theme.colors.brandHover}14`,
      borderColor: `${theme.colors.brandHover}3C`,
    },
    selectChevron: {
      color: `${theme.colors.white}A6`,
    },
    selectChevronActive: {
      color: theme.colors.brandHover,
    },
    sheetBackdrop: {
      //  HARDCODE COLOR VALUE HERE

      backgroundColor: theme.colors.black,
      opacity: 0.6,
    },
    sheetContainer: {
      backgroundColor: theme.colors.background,
      padding: theme.spacing.md,
      borderTopLeftRadius: theme.spacing.md,
      borderTopRightRadius: theme.spacing.md,
      flex: 1,
      borderWidth: 1,
      borderColor: borderTint,
      gap: theme.spacing.md,
    },
    sheetHeader: {
      paddingHorizontal: theme.spacing.sm,
      paddingBottom: theme.spacing.xs,
      borderTopLeftRadius: theme.spacing.xl + theme.spacing.sm,
      borderTopRightRadius: theme.spacing.xl + theme.spacing.sm,
      backgroundColor: 'transparent',
    },
    sheetHandle: {
      alignSelf: 'center',
      width: 54,
      height: 6,
      borderRadius: 999,
      backgroundColor: `${theme.colors.white}24`,
      marginBottom: theme.spacing.xl,
    },
    sheetHeaderRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: theme.spacing.md,
    },
    sheetCloseButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
    },
    sheetCloseButtonPressed: {
      backgroundColor: `${theme.colors.white}12`,
    },
    sheetCloseIcon: {
      color: theme.colors.grey,
    },
    sheetTitle: {
      ...systemWeights.bold,
      ...material.title,
      color: theme.colors.foreground,
    },
    optionList: {
      width: '100%',
      gap: theme.spacing.lg,
      paddingBottom: theme.spacing.md,
    },
    optionRow: {
      width: '100%',
      alignSelf: 'stretch',
      minHeight: 100,
      borderRadius: theme.spacing.lg + theme.spacing.xs,
      paddingHorizontal: theme.spacing.lg,
      paddingVertical: theme.spacing.md,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: cardTint,
      borderWidth: 1,
      borderColor: `${theme.colors.white}06`,
      overflow: 'hidden',
      position: 'relative',
    },
    optionRowSelected: {
      backgroundColor: selectedTint,
      borderColor: `${theme.colors.brandHover}80`,
      shadowColor: theme.colors.brandHover,
      shadowOpacity: 0.18,
      shadowRadius: 18,
      shadowOffset: {
        width: 0,
        height: 8,
      },
    },
    optionRowPressed: {
      backgroundColor: `${theme.colors.white}12`,
    },
    optionRowDisabled: {
      opacity: 0.6,
    },
    optionAccent: {
      position: 'absolute',
      left: 0,
      top: 0,
      bottom: 0,
      width: 4,
      backgroundColor: theme.colors.brandHover,
    },
    optionMain: {
      flex: 1,
      minWidth: 0,
      flexDirection: 'row',
      alignItems: 'center',
    },
    optionContent: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.lg,
      minWidth: 0,
    },
    optionTextBlock: {
      flex: 1,
      minWidth: 0,
      gap: 4,
    },
    optionIconBox: {
      width: 46,
      height: 46,
      borderRadius: theme.spacing.md,
      backgroundColor: `${theme.colors.black}35`,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: `${theme.colors.white}12`,
    },
    optionIconBoxSelected: {
      backgroundColor: `${theme.colors.black}45`,
      borderColor: `${theme.colors.brandHover}44`,
    },
    optionIcon: {
      color: `${theme.colors.white}CC`,
    },
    optionLabel: {
      ...material.subheading,
      ...systemWeights.bold,
      ...globalTextStyles,
      color: theme.colors.foreground,
      flexShrink: 1,
    },
    optionLabelSelected: {
      ...globalTextStyles,
      color: theme.colors.white,
    },
    optionDescription: {
      ...material.body2,
      ...globalTextStyles,
      color: `${theme.colors.grey}CC`,
      flexShrink: 1,
    },
    optionDescriptionSelected: {
      color: `${theme.colors.white}B8`,
    },
    optionIndicator: {
      width: 34,
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      marginLeft: theme.spacing.md,
    },
    selectedCheck: {
      width: 30,
      height: 30,
      borderRadius: 15,
      backgroundColor: theme.colors.brandHover,
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: theme.colors.brandHover,
      shadowOpacity: 0.45,
      shadowRadius: 14,
      shadowOffset: {
        width: 0,
        height: 0,
      },
    },
    unselectedCheck: {
      width: 22,
      height: 22,
      borderRadius: 11,
      borderWidth: 1,
      borderColor: `${theme.colors.white}1A`,
      backgroundColor: theme.colors.foreground,
    },
    sheetFooterHandle: {
      alignSelf: 'center',
      width: '34%',
      height: 6,
      borderRadius: 999,
      backgroundColor: `${theme.colors.white}24`,
      marginBottom: theme.spacing.xs,
    },
    placeholderText: {
      color: `${theme.colors.grey}`,
    },
  });
};
