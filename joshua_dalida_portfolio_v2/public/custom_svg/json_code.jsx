import { useEffect, useRef, useState } from "react"
export default function Json_code (props){

    const textRef = useRef(null);
    const [textWidth , setTextWidth ] = useState(0);

    useEffect(() =>{

        if (textRef.current){
            const bbox = textRef.current.getBBox();
            setTextWidth(bbox.width)
            console.log(textWidth)
        }
    },[props.company]);

    const primary = "#b59b79";
    const secondary = "#443c3d";

    return(
        <svg height='300' width='600'>
          
            <rect width="100%" height="100%" fill="#080c10" rx="12" />
            <rect width="100%" height="10%" fill="#080b0eff" />
            <rect width="100%" height="10%" y="10%" fill="#0b0e13ff" />
            <rect width="100%" height="10%" y="20%" fill="#0f141a" />
            <rect width="100%" height="70%" y="30%" fill="#161b22" />

            <text
                x="50%"
                y="5.5%"
                fill='grey'
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="18"
                fontFamily="monospace"
            >
                {props.company}
            </text>

            <rect x = '85%' y = '4.6%' height='1px' width= '12px' fill = 'grey'/>
            <rect x = '90%' y = '2.7%' height='12px' width= '12px' stroke="grey" strokeWidth='.8px' fill = 'transparent'/>
            <line
                x1='95%'
                x2='97%'
                y1="2.7%"
                y2="7%"
                stroke="grey"
                strokeWidth="1"
                strokeLinecap="round"
            />
            <line
                x1='97%'
                x2='95%'
                y1="2.7%"
                y2="7%"
                stroke="grey"
                strokeWidth="1"
                strokeLinecap="round"
            />

            <rect width={textWidth + 50} height = '10%' x='0' y = '10%' fill = '#0f141a'/>
            <rect width={textWidth + 50} height = '2px' x='0' y = '10%' fill = '#205da8ff'/>
            <line
                x1={textWidth + 25} 
                x2={textWidth + 37}
                y1="13.5%"
                y2="17%"
                stroke="grey"
                strokeWidth="1.5"
                strokeLinecap="round"
            />
            <line
                x1={textWidth + 37} 
                x2={textWidth + 25}
                y1="13.5%"
                y2="17%"
                stroke="grey"
                strokeWidth="1.5"
                strokeLinecap="round"
            />
            
            <text x = '15' y = '17%' fill = '#49eb9aff' ref={textRef}>{props.company}.json</text>
            <circle cx= {textWidth + 70} cy = "15% " r= '4px' fill="purple"/>
            <rect x= {textWidth + 70} y = "15% " width='8px' height = '8px' fill = 'purple' stroke="black" strokeWidth = '1'/>

            <text x = {textWidth + 90} y = '17%' fill = {primary} >Custom_Job.svg</text>

            <text x = '3%' y = '27%' fill='grey'>Desktop </text>


            {/* arrow one */}
            <line
                x1="14%"
                x2="15%"
                y1="24%"
                y2="25.5%"
                stroke="grey"
                strokeWidth="1.5"
                strokeLinecap="round"
            />
            <line
                x1="15%"
                x2="14%"
                y1="25.5%"
                y2="27%" 
                stroke="grey"
                strokeWidth="1.5"
                strokeLinecap="round"
            />

            {/* arrow two */}
            <line
                x1="27%"
                x2="28%"
                y1="24%"
                y2="25.5%"
                stroke="grey"
                strokeWidth="1.5"
                strokeLinecap="round"
            />
            <line
                x1="28%"
                x2="27%"
                y1="25.5%"
                y2="27%" 
                stroke="grey"
                strokeWidth="1.5"
                strokeLinecap="round"
            />

            
            <text x = '16%' y = '27%' fill='grey'>Portfoilo</text>


            <text x = '29%' y = '27%' fill='grey'>{props.company}.json</text>
            <text x = '5%' y = '40% 'fill = 'grey' fontSize="15">1</text>
            <text x = '5%' y = '50% 'fill = 'grey' fontSize="15">2</text>
            <text x = '5%' y = '60% 'fill = 'grey' fontSize="15">3</text>
            <text x = '5%' y = '70% 'fill = 'grey' fontSize="15">4</text>
            <text x = '5%' y = '80% 'fill = 'grey' fontSize="15">5</text>
            <text x = '5%' y = '90% 'fill = 'grey' fontSize="15">6</text>

            <rect width= '.5px' height = '39%' x = '10%' y = '43%' fill='grey'/>

            <text x = '10%' y = '40% 'fill = 'grey' fontSize="20">{'{'}</text>
            <text x = '15%' y = '50% 'fill = '#9CDCFE' fontSize="20">"_id":</text>
            <text x = '23.6%' y = '50%' fill = '#CE9178' fontSize='20'>{props.id}</text> 
            <text x = '15%' y = '60% 'fill = '#9CDCFE' fontSize="20">"company":</text>
            <text x = '32.7%' y = '60%' fill = '#CE9178' fontSize = '20'>{props.company}</text>
            <text x = '15%' y = '70% 'fill = '#9CDCFE' fontSize="20">"year":</text>
            <text x = '25.7%' y = '70%' fill = '#CE9178' fontSize = '20'>{props.year}</text>
            <text x = '15%' y = '80% 'fill = '#9CDCFE' fontSize="20">"role":</text>
            <text x = '24.6%' y = '80%' fill = '#CE9178' fontSize = '20'>{props.role}</text>
            <text x = '10%' y = '90% 'fill = 'grey' fontSize="20">{'}'}</text>
        </svg>
    )
}