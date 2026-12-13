import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FoldSheet, commitMapLeg, replaceMapLeg, resetMapFold, useMapFold } from '../map';
import type { MapPathId } from '../map';
import type { MapStackParamList } from '../navigation/MapNavigator';
import { mapColors } from '../theme/mapColors';

type Props = NativeStackScreenProps<MapStackParamList, 'MapFold'>;

export function MapFoldScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { namedPaths, ink, nextLegOn } = useMapFold();
  const [chosenPath, setChosenPath] = useState<MapPathId>('quarry');
  const [notice, setNotice] = useState<string | null>(null);
  const nextName = nextLegOn(chosenPath);
  const chosen = namedPaths.find((row) => row.id === chosenPath);

  function onCommit() {
    const step = commitMapLeg(chosenPath);
    if (!step) {
      setNotice(`${chosen?.name ?? 'This path'} has no faint leg left.`);
      return;
    }
    setNotice(`${step.pathName} · ${step.legName} went to ink. The other two stay faint.`);
  }

  function onReplace() {
    const last = replaceMapLeg();
    if (!last) {
      setNotice('Nothing in ink to replace.');
      return;
    }
    setNotice(`${last.pathName} · ${last.legName} returned to faint.`);
  }

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={{ paddingBottom: insets.bottom + 28 }}
    >
      <FoldSheet namedPaths={namedPaths} ink={ink} chosenPath={chosenPath} />
      <View style={styles.content}>
        <Text style={styles.count}>
          {ink.length === 0 ? 'All three paths are faint' : `${ink.length} leg${ink.length === 1 ? '' : 's'} in ink`}
        </Text>
        <Text style={styles.notice}>
          {notice ??
            'Commit the next leg of a named path. That path goes to ink. Replace returns the last leg to faint.'}
        </Text>

        <Text style={styles.choiceLabel}>Path to commit</Text>
        <View style={styles.choices}>
          {namedPaths.map((path) => {
            const on = path.id === chosenPath;
            return (
              <Pressable
                key={path.id}
                accessibilityRole="button"
                accessibilityState={{ selected: on }}
                onPress={() => setChosenPath(path.id)}
                style={[styles.choice, on ? styles.choiceOn : styles.choiceOff]}
              >
                <Text style={[styles.choiceText, on ? styles.choiceTextOn : styles.choiceTextOff]}>
                  {path.name}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <Text style={styles.nextLine}>
          {nextName ? `Next faint leg: ${nextName}` : 'No faint leg left on this path'}
        </Text>

        <Pressable accessibilityRole="button" onPress={onCommit} style={styles.primary}>
          <Text style={styles.primaryLabel}>Commit next leg</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={onReplace} style={styles.secondary}>
          <Text style={styles.secondaryLabel}>Replace last leg</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            resetMapFold();
            setNotice('Fold reset. Every path is faint again.');
          }}
          style={styles.ghost}
        >
          <Text style={styles.ghostLabel}>Reset fold</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('MapWalk')}
          style={styles.link}
        >
          <Text style={styles.linkLabel}>Open walk list</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('MapRoute')}
          style={styles.link}
        >
          <Text style={styles.linkLabel}>Open route alone</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('MapRecord')}
          style={styles.record}
        >
          <Text style={styles.recordLabel}>Open map record</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: mapColors.field,
  },
  content: {
    paddingHorizontal: 20,
  },
  count: {
    color: mapColors.mark,
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 4,
  },
  notice: {
    color: mapColors.gold,
    fontSize: 15,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 18,
  },
  choiceLabel: {
    color: mapColors.mark,
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.3,
    marginBottom: 8,
  },
  choices: {
    gap: 8,
    marginBottom: 10,
  },
  choice: {
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderWidth: 1.5,
  },
  choiceOn: {
    backgroundColor: mapColors.gold,
    borderColor: mapColors.gold,
  },
  choiceOff: {
    backgroundColor: 'transparent',
    borderColor: 'rgba(255,210,0,0.45)',
  },
  choiceText: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },
  choiceTextOn: {
    color: mapColors.field,
  },
  choiceTextOff: {
    color: mapColors.mark,
  },
  nextLine: {
    color: mapColors.mark,
    fontSize: 14,
    marginBottom: 14,
    textAlign: 'center',
  },
  primary: {
    backgroundColor: mapColors.gold,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 10,
  },
  primaryLabel: {
    color: mapColors.field,
    fontSize: 17,
    fontWeight: '700',
  },
  secondary: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 10,
  },
  secondaryLabel: {
    color: mapColors.mark,
    fontSize: 17,
    fontWeight: '700',
  },
  ghost: {
    borderColor: mapColors.mark,
    borderWidth: 1.5,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 14,
  },
  ghostLabel: {
    color: mapColors.mark,
    fontSize: 16,
    fontWeight: '700',
  },
  link: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 10,
  },
  linkLabel: {
    color: mapColors.mark,
    fontSize: 16,
    fontWeight: '700',
  },
  record: {
    borderColor: mapColors.gold,
    borderWidth: 1.5,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
  },
  recordLabel: {
    color: mapColors.mark,
    fontSize: 16,
    fontWeight: '700',
  },
});
