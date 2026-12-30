import Alert from '@mui/material/Alert';
import InfoOutlined from '@mui/icons-material/InfoOutlined';
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined';
import { isDatePastRsvpDeadline, isDatePastWeddingDate } from '../../utils/dateUtil';
import type { RsvpAlertProps } from '../../types/Props';

export default function RsvpAlert(props: RsvpAlertProps) {
	const currentDate = new Date();
	const isWeddingDatePast = isDatePastWeddingDate(currentDate);
	const isPastRsvpDeadline = isDatePastRsvpDeadline(currentDate);
	let alertMessage = props.alertMessage;
	let alertSeverity: 'info' | 'error' = 'info';
	let alertColor: 'warning' | 'error' = 'warning';

	const deadlinePast = isWeddingDatePast || isPastRsvpDeadline;

	const alertSymbol = !deadlinePast ? (
		<InfoOutlined htmlColor="var(--dark-gold)" />
	) : (
		<WarningAmberOutlinedIcon htmlColor="var(--dark-salmon)" />
	);

	if (deadlinePast) {
		alertSeverity = 'error';
		alertColor = 'error';
	}

	if (isPastRsvpDeadline && props.showPastDeadlineMessage) {
		alertMessage =
			'The RSVP deadline has passed. You may still submit your RSVP, but please contact us to let us know if you are attending.';
	}

	return (
		<Alert
			id="rsvpAlert"
			icon={alertSymbol}
			severity={alertSeverity}
			color={alertColor}
			sx={{
				textAlign: 'center',
				marginBottom: props.useMarginBottom ? '1rem' : '0rem',
				fontSize: '1rem',
				width: `fit-content`,
				justifySelf: 'center',
			}}
		>
			{alertMessage}
		</Alert>
	);
}
