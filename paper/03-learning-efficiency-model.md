# 3. Learning Efficiency Model

Address AI learning efficiency is not only lower loss per token. The useful
objective is:

\[
E = \frac{G_{task} + G_{transfer} + G_{human}}{C_{data} + C_{label} + C_{compute} + C_{risk}}
\]

where:

- \(G_{task}\) is task quality gain;
- \(G_{transfer}\) is cross-country and cross-task reuse;
- \(G_{human}\) is reduction in human correction effort;
- \(C_{data}\) is data acquisition and cleaning cost;
- \(C_{label}\) is annotation cost;
- \(C_{compute}\) is training and inference cost;
- \(C_{risk}\) is privacy, hallucination, and operational risk.

The model rewards training signals that improve many address tasks at once,
such as country schemas, administrative hierarchy, transliteration tables,
postal-zone status, AMT ambiguity labels, and AddressGrid cells.

