const DEFAULT_IMG = 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=3840&q=80';

const SUBJECT_IMAGES = {
    'Data Structures': 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=3840&q=80',
    'Algorithms': 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=3840&q=80',
    'Operating Systems': 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=3840&q=80',
    'Database Management Systems': 'https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?auto=format&fit=crop&w=3840&q=80',
    'Computer Networks': 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=3840&q=80',
    'Software Engineering': 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=3840&q=80',
    'Web Development': 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=3840&q=80',
    'Artificial Intelligence': 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=3840&q=80',
    'Machine Learning': 'https://images.unsplash.com/photo-1555949963-aa79dcee981d?auto=format&fit=crop&w=3840&q=80',
    'Cybersecurity': 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=3840&q=80',
    'Compiler Design': 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=3840&q=80',
    'Cloud Computing': 'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=3840&q=80',
    'Embedded Systems': 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=3840&q=80',
    'Internet of Things': 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=3840&q=80'
};

export function getSubjectImage(subject){
    if(!subject) return DEFAULT_IMG;
    return SUBJECT_IMAGES[subject] || DEFAULT_IMG;
}


