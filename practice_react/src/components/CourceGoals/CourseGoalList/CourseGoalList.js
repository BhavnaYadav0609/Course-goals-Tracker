import React from 'react';
import CourseGoalItem from '../CourseGoalItem/CourseGoalItem';
import styles from './CourseGoalList.module.css';

const CourseGoalList = props => {
  return (
    <ul className={styles['goal-list']}>
      {props.items.map(goal => (
        <CourseGoalItem
          key={goal.id}
          id={goal.id}
          text={goal.text}
          onDelete={props.onDeleteItem}
        />
      ))}
    </ul>
  );
};

export default CourseGoalList;