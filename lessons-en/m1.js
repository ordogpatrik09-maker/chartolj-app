// Chartolj! — English lesson translations, module 1 (Technical Analysis).
// Keys are LESSONS_DATA indices; quiz option order matches LESSONS_DATA.
window.LESSONS_EN = Object.assign(window.LESSONS_EN || {}, {
"5": {"t": "Anatomy of a Candlestick Chart", "s": "Understanding the language of candlestick charts", "cards": [
  {"t": "The four core data points of a candle", "b": "<p>Every candle records four prices for a given time interval: <strong style=\"color:#CC66FF\">open, high, low, close</strong> — this is where the abbreviation OHLC comes from.</p>"},
  {"t": "The body and the wick", "b": "<p>The thick part of the candle, the <strong style=\"color:#CC66FF\">body</strong>, shows the range between the open and close price. The thin lines, the <strong style=\"color:#CC66FF\">wicks (shadows)</strong>, mark the highest and lowest price reached during the interval — a long wick can signal strong rejection at a price level.</p>"},
  {"t": "Green/red (bullish/bearish) colouring", "b": "<p>If the close is higher than the open, the candle is typically <strong style=\"color:#CC66FF\">green (bullish)</strong> — buying pressure dominated. If the close is lower, the candle is <strong style=\"color:#CC66FF\">red (bearish)</strong> — selling pressure dominated during that period.</p>"},
  {"t": "Why is a candlestick chart more useful than a line chart for day trading?", "b": "<p>A simple line chart only connects closing prices, losing the <strong style=\"color:#CC66FF\">fight between buyers and sellers</strong> within the interval. The candlestick chart shows this fight — e.g. a long upper wick shows that buyers tried to push price higher, but sellers pushed it back down.</p>"}],
 "qs": [
  {"q": "What makes up the body of a candle?", "o": ["The exact commission charged by the broker that day", "Only the average daily trading volume", "Only the distance between the daily high and low", "The range between the open and close price"], "e": "The body of a candle marks the range between the open and close price, showing the main part of the move."},
  {"q": "What do the wicks (shadows) mark?", "o": ["The simple, plain difference between open and close", "The total aggregated trading volume for the day", "The broker's exact daily commission, expressed in dollars", "The highest and lowest price of the period, beyond the body"], "e": "The wicks show the highest and lowest price reached during the period, beyond the boundaries of the body."},
  {"q": "Why is a candle typically green (or white)?", "o": ["Randomly, decided by the software with no underlying logic", "Because the open was higher than the close that day", "Because the close was higher than the open", "Because the broker's platform always defaults to green by design"], "e": "A candle is typically green (or white) when the close was higher than the open, signalling a rise."},
  {"q": "What does a long upper wick signal on its own?", "o": ["Nothing, wicks never carry any real, practical meaning", "Strong, sustained buying pressure throughout the whole period", "Always an immediate, certain continuation in the same direction", "That price rose high during the period, then pulled back"], "e": "A long upper wick shows that price rose high during the period, then pulled back."},
  {"q": "Why does context matter more than the candle in isolation?", "o": ["The same shape can mean something different depending on its place in the trend", "It doesn't, every single candle gives complete information on its own", "Because context never matters at all in candlestick analysis", "Because every candle always carries the same meaning, regardless of anything"], "e": "The same candle shape can carry a different meaning depending on where it appears within the trend."}]},
"6": {"t": "Trend and Trendlines", "s": "How to identify and draw the market's direction", "cards": [
  {"t": "What is a trend?", "b": "<p>A <strong style=\"color:#CC66FF\">trend</strong> is the overall, sustained direction of price. In an uptrend we see a series of progressively higher highs and higher lows; in a downtrend, the opposite.</p>"},
  {"t": "How do you draw a trendline?", "b": "<p>In an uptrend you draw the trendline through <strong style=\"color:#CC66FF\">at least two consecutive swing lows</strong>; in a downtrend, through two consecutive swing highs. The more touch points confirm the line, the more relevant it's considered to be.</p>"},
  {"t": "The sideways market", "b": "<p>When price forms neither an uptrend nor a downtrend, but instead <strong style=\"color:#CC66FF\">moves within a range</strong>, we call it a sideways market. In this case trend-following strategies don't work well — range trading can be more effective instead.</p>"},
  {"t": "The significance of a trendline break", "b": "<p>When price <strong style=\"color:#CC66FF\">convincingly breaks</strong> a trendline (not just briefly touching it), it's often a sign of a weakening or reversing trend — but it's important to wait for confirmation (e.g. a break confirmed by the close), because fakeouts are common.</p>"}],
 "qs": [
  {"q": "What characterises an uptrend?", "o": ["Progressively higher highs and progressively higher lows", "Random, patternless jumping around in price", "Completely flat, unchanging price movement throughout", "Progressively lower highs and progressively lower lows"], "e": "An uptrend is characterised by a series of progressively higher highs and higher lows."},
  {"q": "How do you draw an uptrend's trendline?", "o": ["By plotting the average daily volume on a separate chart", "By connecting at least two consecutive swing lows from below", "By connecting the highs with a straight line from above", "By connecting the daily open prices with a single straight line"], "e": "An uptrend's trendline is drawn by connecting at least two consecutive swing lows from below."},
  {"q": "What can a trendline break signal?", "o": ["Always an immediate, complete trend reversal in every single case", "Always just random, meaningless price fluctuation, nothing more", "A possible weakening or reversal of the trend", "Nothing, trendlines never carry any real meaning at all"], "e": "A trendline break can signal a possible weakening or reversal of the trend, and requires confirmation."},
  {"q": "Why is a trendline backed by more touch points more reliable?", "o": ["Because a trendline's accuracy depends solely on the chart's colour", "It isn't more reliable, the number of touch points never matters at all", "Because only the very last touch point matters, the rest is irrelevant", "More touch points strengthen the line's real relevance"], "e": "A trendline confirmed by several touch points is considered a stronger, more reliable level."},
  {"q": "Why is drawing a trendline subjective?", "o": ["Because the law precisely regulates how it must be drawn everywhere", "Traders can choose the points they connect differently", "It isn't subjective, there is always only a single, objective way", "Because the software always draws it automatically and perfectly"], "e": "Drawing a trendline is subjective because traders can choose the connected points differently."}]},
"7": {"t": "Support and Resistance", "s": "The market's invisible floor and ceiling", "cards": [
  {"t": "What is support?", "b": "<p><strong style=\"color:#CC66FF\">Support</strong> is a price level where, in the past, buying pressure was strong enough to stop or reverse a decline — as if it were a \"floor\" beneath price.</p>"},
  {"t": "What is resistance?", "b": "<p><strong style=\"color:#CC66FF\">Resistance</strong> is the opposite: a level where selling pressure previously stopped a rise — a \"ceiling\" that price finds hard to break through.</p>"},
  {"t": "The role reversal principle", "b": "<p>One of the most important phenomena: if price <strong style=\"color:#CC66FF\">convincingly breaks</strong> through a resistance level, that level often becomes support in the future — and conversely, a broken support level can turn into resistance.</p>"},
  {"t": "Why is support/resistance a \"zone\" rather than an exact line?", "b": "<p>Beginners often picture support/resistance as a single precise price number, but in reality these are more like <strong style=\"color:#CC66FF\">zones</strong> — price often crosses it by a few tenths of a percent before bouncing back. That's why many experienced traders work with a small tolerance band, not a single exact price.</p>"}],
 "qs": [
  {"q": "What is support?", "o": ["The broker's total daily commission, expressed in dollars", "A level where a decline typically stops as buying pressure appears", "The official, mandatory daily limit on the number of trades", "A level where price typically struggles to break through higher"], "e": "Support is a price level where a decline typically stops, because buying pressure appears."},
  {"q": "What is resistance?", "o": ["A level where a decline typically stops due to buying pressure", "The official, pre-set exact time the market opens", "The simple, standalone measure of average daily trading volume", "A level where a rise typically stalls, due to selling pressure"], "e": "Resistance is a price level where a rise typically stalls, because selling pressure appears."},
  {"q": "What happens when a resistance level is broken?", "o": ["The market officially shuts down once the break occurs", "It often turns from resistance into support (role reversal)", "Nothing of real significance ever changes in the market's structure", "Price always immediately falls back below the original level"], "e": "A broken resistance level often turns into support — this is called role reversal."},
  {"q": "Why is a level that's been tested multiple times stronger?", "o": ["Because every single test automatically weakens the level", "Because the level only becomes valid at all after the first test", "It isn't stronger, the number of tests never matters at all", "Multiple successful tests reinforce the level's real relevance"], "e": "A level that has been successfully tested multiple times without being broken is considered stronger."},
  {"q": "Why is it worth treating these as zones rather than exact lines?", "o": ["It isn't, you should always treat it as a single, exact price level", "Because the zone approach is always misleading and inaccurate", "Price rarely reacts at exactly one price level, more often within a band", "Because support and resistance never actually exist in the market"], "e": "Price rarely reacts at exactly one price level, which is why it's better to treat the level as a narrower zone."}]},
"8": {"t": "Chart Patterns", "s": "Recurring patterns that signal the market's likely next move", "cards": [
  {"t": "Head and Shoulders", "b": "<p>The <strong style=\"color:#CC66FF\">head and shoulders</strong> pattern consists of three peaks: a middle, higher peak (the head) between two lower peaks (the shoulders). It's one of the best-known reversal patterns, typically signalling the end of an uptrend.</p>"},
  {"t": "Double Top and Double Bottom", "b": "<p>A <strong style=\"color:#CC66FF\">double top</strong> forms when price tries to break a level twice but bounces back both times — this signals weakening momentum and a possible reversal. A double bottom is its mirror image, to the downside.</p>"},
  {"t": "Flag and Triangle", "b": "<p>A <strong style=\"color:#CC66FF\">flag</strong> is a short, tight consolidation after a strong move (the pole), which typically continues in the original direction. In <strong style=\"color:#CC66FF\">triangle</strong> patterns (symmetrical, ascending, descending), price moves within a progressively narrowing range before breaking out in one direction.</p>"},
  {"t": "Why aren't these patterns 100% reliable?", "b": "<p>It's important to understand: chart patterns are <strong style=\"color:#CC66FF\">probabilistic tools, not guarantees</strong>. The same pattern sometimes works out, sometimes doesn't — so you should never open a position based on a single pattern without risk management (a stop-loss).</p>"}],
 "qs": [
  {"q": "What is the main purpose of chart patterns?", "o": ["Precisely calculating the broker's exact daily commission in dollars", "Only the precise, numeric measurement of daily volume", "Precisely determining the market's official opening time", "Identifying recurring price patterns to forecast possible future movement"], "e": "The purpose of chart patterns is to identify recurring price patterns in order to forecast possible future movement."},
  {"q": "What's the difference between continuation and reversal patterns?", "o": ["Reversal patterns never actually occur in real markets", "Continuation patterns always occur far more rarely in the market", "They're functionally interchangeable, so the distinction never matters", "Continuation signals the trend continuing, reversal signals its end"], "e": "Continuation patterns can signal the trend continuing, while reversal patterns can signal the trend's end."},
  {"q": "Why is volume important for confirming a pattern?", "o": ["Because volume is only relevant for candlestick patterns, not chart patterns", "It isn't important, volume is never linked to chart patterns", "Because low volume always gives a stronger, more reliable signal", "High volume on the breakout can confirm the pattern's validity"], "e": "High volume at the moment of breakout can confirm the validity of the given pattern."},
  {"q": "Why shouldn't you base a decision solely on one chart pattern?", "o": ["Because the law forbids trading based on chart patterns", "You can, a single pattern is always completely sufficient on its own", "Because chart patterns never carry any real, useful information", "No single pattern is 100% reliable, confirmation is needed"], "e": "No single chart pattern is 100% reliable, which is why it's worth seeking additional confirmation."},
  {"q": "What can happen if a pattern doesn't play out as expected?", "o": ["It can become invalid, requiring a disciplined exit", "It automatically turns into a completely different pattern", "This can never happen, every pattern always plays out as expected", "The market officially halts until the pattern is completed"], "e": "If a pattern fails to play out, it can become invalid, which calls for a disciplined exit from the position."}]},
"9": {"t": "Moving Averages (EMA/SMA)", "s": "The smoothed trendline that filters out the noise", "cards": [
  {"t": "What is a moving average?", "b": "<p>A <strong style=\"color:#CC66FF\">moving average</strong> shows the average price over a set number of periods, continuously updating — it smooths out price's daily \"noise\" and makes the underlying trend easier to see.</p>"},
  {"t": "SMA vs EMA", "b": "<p>The <strong style=\"color:#CC66FF\">SMA (Simple Moving Average)</strong> weighs every period equally. The <strong style=\"color:#CC66FF\">EMA (Exponential Moving Average)</strong> gives more weight to recent prices, so it reacts faster to current market movement — this is why the EMA is often preferred in day trading.</p>"},
  {"t": "Moving average as dynamic support/resistance", "b": "<p>In an uptrend, a moving average often behaves as <strong style=\"color:#CC66FF\">dynamic support</strong> — price pulls back to it, then bounces higher again. In a downtrend the same applies in reverse, acting as dynamic resistance.</p>"},
  {"t": "Crossover strategies", "b": "<p>One of the most popular signals is the <strong style=\"color:#CC66FF\">crossover</strong> of two moving averages of different periods — e.g. when a shorter (faster) EMA crosses above a longer (slower) EMA, many consider this a buy signal (similar logic to a \"golden cross\", just over a shorter timeframe).</p>"}],
 "qs": [
  {"q": "What's the difference between SMA and EMA?", "o": ["There is no meaningful difference between them, the two are identical", "The EMA can never be used in a day trading context, anywhere", "The EMA gives more weight to recent prices, reacting faster", "The SMA always reacts faster than the EMA, in every single case"], "e": "The EMA (exponential moving average) gives more weight to recent prices, so it reacts faster than the SMA."},
  {"q": "What can a crossover of a shorter and longer moving average signal?", "o": ["Always an immediate, guaranteed trend reversal in every single case", "A possible trend change or a change in momentum", "Only the broker's exact daily change in commission", "Nothing, crossovers never carry any real, practical meaning"], "e": "A crossover of moving averages can signal a possible trend change or a change in momentum."},
  {"q": "Why can a moving average act as dynamic support/resistance?", "o": ["Price often pulls back to and reacts at the moving average's level", "Because the broker always officially designates it as a fixed level", "Because the moving average always stays at a fixed, unchanging price", "It can't, moving averages never have this kind of function"], "e": "A moving average can function as dynamic support/resistance because price often pulls back to it."},
  {"q": "Why does a moving average give a lagging signal?", "o": ["It's calculated from past prices, so it's inherently a lagging measure", "Because the broker deliberately slows down the moving average's updates", "It doesn't give a lagging signal, it always reacts instantly, in real time", "Because the moving average always precisely projects future price"], "e": "A moving average is calculated from past prices, so by its nature it gives a somewhat lagging signal."},
  {"q": "Which moving average reacts faster to a sudden price change?", "o": ["The EMA reacts faster", "The SMA always reacts far faster than the EMA", "Both react at exactly the same speed in every single case", "Neither reacts to any price change whatsoever"], "e": "The EMA reacts faster to a sudden price change, because it gives more weight to the most recent prices."}]},
"10": {"t": "The RSI Indicator", "s": "The momentum gauge that signals overbought and oversold levels", "cards": [
  {"t": "What is the RSI?", "b": "<p>The <strong style=\"color:#CC66FF\">RSI (Relative Strength Index)</strong> is a momentum oscillator ranging from 0 to 100, which measures how fast and by how much price has recently changed.</p>"},
  {"t": "Overbought and oversold zones", "b": "<p>Traditionally, an <strong style=\"color:#CC66FF\">RSI above 70 signals \"overbought\"</strong> conditions — a possible correction approaching — while an <strong style=\"color:#CC66FF\">RSI below 30 signals \"oversold\"</strong> conditions, which can signal a possible bounce.</p>"},
  {"t": "Divergence: when price and the RSI \"disagree\"", "b": "<p>One of the strongest signals is <strong style=\"color:#CC66FF\">divergence</strong>: if price makes a new high but the RSI doesn't (bearish divergence), it can point to weakening momentum and a possible reversal — and the reverse at a low (bullish divergence).</p>"},
  {"t": "Why is it risky to blindly follow the RSI in a strong trend?", "b": "<p>In a strong trend, the RSI can <strong style=\"color:#CC66FF\">stay in the overbought or oversold zone for a long time</strong> without the trend reversing — anyone trading against a strong move purely on the RSI can easily suffer a string of losses. The RSI should always be used together with other tools (e.g. trend, support/resistance).</p>"}],
 "qs": [
  {"q": "What does the RSI measure?", "o": ["The speed and magnitude of price movement, signalling momentum", "The change in daily volume", "The exact length of the market's official trading hours", "The broker's exact weekly spread cost, expressed in dollars"], "e": "The RSI (Relative Strength Index) measures the speed and magnitude of price movement, signalling momentum."},
  {"q": "What range does the RSI value move within?", "o": ["Always exactly zero, it never changes, staying a fixed value", "0 to 100", "Only whole numbers between -50 and +50", "From negative infinity to positive infinity, without limit"], "e": "The RSI moves within a range of 0 to 100."},
  {"q": "What traditionally signals an overbought condition on the RSI?", "o": ["A value of exactly 50, which always marks the midpoint", "A value above 70", "A value below 30, which counts as a low level", "A negative value, which theoretically can never occur in practice"], "e": "Traditionally, an RSI value above 70 is considered overbought."},
  {"q": "What does RSI divergence mean?", "o": ["When the RSI and price move in exactly the same direction", "The simple mathematical product of daily volume and the RSI", "When price and the RSI move in opposite directions", "The broker's exact, aggregated daily change in commission"], "e": "Divergence occurs when price and the RSI move in opposite directions."},
  {"q": "Why can the RSI give a less reliable signal in a strong trend?", "o": ["Because in a strong trend the RSI automatically stops updating", "It can't, the RSI is always equally reliable in every situation", "It can stay overbought/oversold for a long time during a strong trend", "Because the RSI can only be calculated at all in a sideways market"], "e": "During a strong trend, the RSI can stay overbought or oversold for a long time without a reversal occurring."}]},
"11": {"t": "Bollinger Bands", "s": "A visual gauge of volatility", "cards": [
  {"t": "What are Bollinger Bands?", "b": "<p><strong style=\"color:#CC66FF\">Bollinger Bands</strong> consist of a middle moving average and two bands calculated from standard deviation, drawn around price. The width of the bands reflects market volatility.</p>"},
  {"t": "Squeeze: the calm before the storm", "b": "<p>When the bands <strong style=\"color:#CC66FF\">squeeze tightly together</strong>, it signals low volatility — this can often be a precursor to an upcoming, strong breakout, although it doesn't signal the direction on its own.</p>"},
  {"t": "The bands as dynamic extremes", "b": "<p>When price <strong style=\"color:#CC66FF\">reaches the upper band</strong>, it signals a relatively high price for the current volatility (not necessarily a sell signal); reaching the lower band signals a relatively low price.</p>"},
  {"t": "The \"walking the band\" phenomenon", "b": "<p>In a strong trend, price can <strong style=\"color:#CC66FF\">\"walk\" along the upper (or lower) band for a sustained period</strong> without reverting to the midline — this is an important reminder that touching the band isn't automatically a signal to trade against the trend.</p>"}],
 "qs": [
  {"q": "What does the Bollinger Bands system consist of?", "o": ["The total aggregated daily trading volume", "A midline, plus upper and lower bands based on standard deviation", "Only a single, standalone moving average line on the chart", "The exact number of trades the broker allows per day"], "e": "Bollinger Bands consist of a midline (moving average) and an upper/lower band calculated from standard deviation."},
  {"q": "What does a squeeze of the bands signal?", "o": ["Low volatility, often as a precursor to an upcoming breakout", "Always an immediate, guaranteed trend reversal in the next minute", "Strong, sustained volatility in the market right now", "The market's official, mandatory close for that day"], "e": "A squeeze of the bands signals low volatility, which can often be a precursor to an upcoming breakout."},
  {"q": "What can it mean if price touches the upper band?", "o": ["Always an immediate, certain sell signal on its own", "Nothing, it's a completely random event with no meaning", "Strong momentum, or potentially overbought conditions", "An automatic, significant rise in the broker's commission"], "e": "Price can touch the upper band due to strong momentum or potentially overbought conditions as well."},
  {"q": "Why isn't touching the band by itself a buy/sell signal?", "o": ["In a strong trend price can travel along the band for a sustained period", "Because Bollinger Bands never actually touch each other in reality", "Because the bands serve only a decorative, aesthetic purpose", "It is, it always counts as a clear, standalone buy/sell signal"], "e": "In a strong trend price can travel along the band for a sustained period without a reversal occurring."},
  {"q": "Why is the Bollinger Band Width indicator useful?", "o": ["It gives an objective, numeric value for the width of the bands", "Because it only measures volume, it has no other function at all", "It isn't useful, it's a pointless, redundant addition to the system", "Because it always fully replaces the need for Bollinger Bands"], "e": "The Band Width gives an objective, numeric value for the width of the bands, helping to identify a squeeze."}]},
"12": {"t": "Volume Analysis", "s": "The force behind the move: how much money drove the price", "cards": [
  {"t": "What is volume, and why does it matter?", "b": "<p><strong style=\"color:#CC66FF\">Volume</strong> shows the quantity traded during a given period. A price move is far <strong style=\"color:#CC66FF\">more convincing when accompanied by high volume</strong> — this signals that many market participants stand behind the move, not just a handful of small orders.</p>"},
  {"t": "Volume confirmation on a breakout", "b": "<p>A breakout of support/resistance or a chart pattern is <strong style=\"color:#CC66FF\">suspicious on low volume</strong> — there's a much greater chance it's a fakeout. A breakout accompanied by high volume is a far more reliable signal.</p>"},
  {"t": "Volume drying up at the end of a trend", "b": "<p>If a trend continues but <strong style=\"color:#CC66FF\">volume is gradually declining</strong>, it often signals the trend running out of steam, weakening — fewer and fewer market participants \"believe\" the move will continue.</p>"},
  {"t": "Volume as a lie detector behind price", "b": "<p>Price alone only shows \"what happened\" — volume shows <strong style=\"color:#CC66FF\">\"how seriously the market meant it\"</strong>. That's why most experienced day traders never analyse a chart pattern or indicator without examining volume at the same time.</p>"}],
 "qs": [
  {"q": "What is the basic meaning of volume?", "o": ["The market's official opening and closing time, precisely", "The quantity of trades executed during the given period", "The difference between the day's highest and lowest value", "The simple difference between the daily high and low price"], "e": "Volume shows the quantity of trades executed during the given period."},
  {"q": "Why does volume matter for confirming breakouts?", "o": ["High volume signals real, broad participation in the move", "Because volume only becomes relevant after the daily close", "It doesn't matter, a breakout is always sufficient evidence on its own", "Low volume signals the strongest possible breakouts"], "e": "High volume signals real, broad market participation, reinforcing the credibility of the breakout."},
  {"q": "What can declining volume signal in an ongoing trend?", "o": ["Nothing, volume is never linked to the trend's condition", "Always an immediate, guaranteed trend continuation in the next period", "Strengthening, healthy conviction behind the trend's direction, constantly", "Weakening underlying conviction behind the trend's direction"], "e": "Declining volume in an ongoing trend can point to weakening underlying conviction behind the trend."},
  {"q": "Why is a low-volume breakout suspicious?", "o": ["Because low volume always guarantees the move will continue, for certain", "Because volume never influences a breakout's real reliability", "It isn't suspicious, low volume always gives a reliable signal", "Fewer market participants stand behind the move, raising the odds of a fakeout"], "e": "In a low-volume breakout, fewer market participants stand behind the move, raising the odds of a false signal."},
  {"q": "How can volume be used to look for divergence?", "o": ["If price rises but volume declines, it can signal weakening", "Because volume always precisely tracks price's direction, automatically", "Because divergence is only meaningful for indicators, not for volume", "It can't be used this way, volume and divergence are unrelated concepts"], "e": "If price rises but volume declines, it can signal weakening underlying buying strength."}]},
"13": {"t": "VWAP in Day Trading", "s": "Institutional traders' favourite reference line", "cards": [
  {"t": "What is the VWAP?", "b": "<p>The <strong style=\"color:#CC66FF\">VWAP (Volume Weighted Average Price)</strong> is the volume-weighted average of the price traded during the day — it restarts from zero every day, and keeps updating continuously until the close.</p>"},
  {"t": "Why do institutional traders use it specifically?", "b": "<p>Large institutions (funds, banks) often <strong style=\"color:#CC66FF\">measure the quality of their execution against the VWAP</strong> — buying below VWAP or selling above it counts as \"good\" execution. Because of this, levels around the VWAP often behave as genuine support/resistance.</p>"},
  {"t": "VWAP as an intraday trend reference", "b": "<p>If price stays <strong style=\"color:#CC66FF\">above the VWAP</strong>, it generally signals a bullish intraday mood; staying <strong style=\"color:#CC66FF\">below the VWAP</strong> points to a bearish mood.</p>"},
  {"t": "Why does it reset to zero every day?", "b": "<p>The VWAP is specifically an <strong style=\"color:#CC66FF\">intraday measure</strong> — it restarts at the beginning of every trading day, because for day trading what matters is that day's average price, not a multi-day historical average.</p>"}],
 "qs": [
  {"q": "What does VWAP stand for?", "o": ["Volume-weighted average price over the course of the day", "The day's highest price multiplied by volume", "The simple average of the day's highest and lowest price", "The simple arithmetic average of the daily close and open price"], "e": "VWAP (Volume Weighted Average Price) shows the volume-weighted average price over the course of the day."},
  {"q": "Why does the VWAP matter to institutional traders?", "o": ["Because the VWAP automatically guarantees them the best price of the day", "It serves as a reference to assess whether their execution was above/below average", "It has no significance for them, it only matters to retail traders", "Because the law requires them to strictly, exclusively follow the VWAP"], "e": "Many institutions use the VWAP as a reference to assess whether their execution was above or below average."},
  {"q": "How can the VWAP be used as a dynamic level?", "o": ["Price often pulls back to and reacts at the VWAP line", "It can't be used this way, the VWAP is only suited to after-the-fact analysis", "Because the VWAP only becomes calculable at all at the end of the day", "Because the VWAP always stays at a fixed, unchanging price all day"], "e": "The VWAP can function as dynamic support/resistance, because price often pulls back to it."},
  {"q": "Why does the VWAP reset to zero every day?", "o": ["Because the VWAP is only recalculated once a week, on Mondays", "Because the broker manually resets it precisely every night", "It doesn't reset, it keeps calculating continuously without interruption", "It's an intraday measure, restarting every trading day"], "e": "The VWAP is an intraday measure, so it restarts from zero every trading day, beginning at the open."},
  {"q": "What can it signal if price stays above the VWAP for a sustained period?", "o": ["A bullish bias during the day", "The market's official, immediate shutdown for that trading day", "Nothing, a position relative to the VWAP never carries any meaning", "A bearish, weakening market mood throughout the day, constantly"], "e": "If price stays above the VWAP for a sustained period, it can signal a bullish bias during the day."}]},
"26": {"t": "The MACD Indicator", "s": "The relationship between moving averages as a momentum signal", "cards": [
  {"t": "What is the MACD?", "b": "<p>The <strong style=\"color:#CC66FF\">MACD (Moving Average Convergence Divergence)</strong> shows the difference between two exponential moving averages (typically 12- and 26-period), paired with a \"signal line\" (typically a 9-period EMA of the MACD line).</p>"},
  {"t": "The MACD histogram", "b": "<p>The <strong style=\"color:#CC66FF\">histogram</strong> shows the difference between the MACD line and the signal line as a bar chart — the taller the bar, the stronger the momentum in that direction.</p>"},
  {"t": "Crossover signals", "b": "<p>When the <strong style=\"color:#CC66FF\">MACD line crosses above the signal line</strong>, many consider it a buy signal; when it crosses below, a sell signal — though like any indicator, this isn't reliable enough on its own.</p>"},
  {"t": "MACD divergence", "b": "<p>Similar to the RSI, the MACD can also show <strong style=\"color:#CC66FF\">divergence</strong> against price — if price makes a new high but the MACD doesn't, it can point to weakening momentum and a possible reversal.</p>"}],
 "qs": [
  {"q": "What does the MACD show?", "o": ["The exact length of the market's official opening and closing hours", "The ratio of daily volume to price", "The degree of volatility", "The relationship between two moving averages, signalling momentum"], "e": "The MACD shows the relationship between two moving averages, giving a momentum signal."},
  {"q": "What is the role of the signal line?", "o": ["It's always exactly identical to the MACD line, never differing from it", "It only shows the daily open price in a simple form", "A moving average of the MACD line, whose crossover gives a signal", "It has no role, it's purely a decorative element on the chart"], "e": "The signal line is a moving average of the MACD line, and its crossover can give a trading signal."},
  {"q": "What does the MACD histogram show?", "o": ["It shows the average daily volume in a simple form", "The distance between the MACD and the signal line, visually", "The broker's exact daily change in commission, in dollars", "The market's official trading hours, displayed graphically"], "e": "The histogram visually displays the distance between the MACD line and the signal line."},
  {"q": "Why is it useful to look for MACD divergence?", "o": ["It can signal weakening momentum against the price movement", "Because divergence always signals an immediate, guaranteed reversal", "It isn't useful, divergence never gives any relevant information", "Because the MACD can never show divergence under any circumstances"], "e": "MACD divergence can signal weakening momentum when it fails to follow price's movement."},
  {"q": "When can the MACD give a less reliable signal?", "o": ["It never gives an unreliable signal under any market conditions", "In a sideways market, moving within a range", "In a strong, one-directional trend", "Right in the middle of a strong, one-directional trend, constantly"], "e": "In a sideways, range-bound market the MACD often gives less reliable, false signals."}]},
"27": {"t": "Fibonacci Retracement", "s": "The mathematical ratios that behave as support/resistance", "cards": [
  {"t": "What is a Fibonacci retracement?", "b": "<p><strong style=\"color:#CC66FF\">Fibonacci retracement levels</strong> (most commonly 23.6%, 38.2%, 50%, 61.8%, 78.6%) are levels calculated from a significant price move (peak to trough, or vice versa), which many traders watch as potential support/resistance.</p>"},
  {"t": "Why do these levels work?", "b": "<p>It isn't \"magic\" mathematics — Fibonacci levels can be relevant because <strong style=\"color:#CC66FF\">so many market participants watch and trade around them</strong>, which can turn them into a self-fulfilling prophecy.</p>"},
  {"t": "The special role of the 61.8% level", "b": "<p>The <strong style=\"color:#CC66FF\">61.8% level</strong> (the \"golden ratio\") is considered by many to be the most important retracement level — in a strong trend price often finds support/resistance here before continuing.</p>"},
  {"t": "Why be cautious using Fibonacci?", "b": "<p>Fibonacci levels are <strong style=\"color:#CC66FF\">subjective</strong> — depending on where you draw the line from and to, you get different levels. You should never base a trading decision on them alone, without other confirmation (e.g. volume, a candlestick pattern).</p>"}],
 "qs": [
  {"q": "What is a Fibonacci retracement based on?", "o": ["The ratio between the body and wicks of the most recent candle", "Double the previous day's closing price", "Halving the distance between the most recent high and low", "Applying ratios derived from a mathematical number sequence to price"], "e": "A Fibonacci retracement applies ratios derived from the Fibonacci number sequence to a price movement."},
  {"q": "Which level is considered the most important by many?", "o": ["The 61.8% level (the golden ratio)", "The 0% level, which marks only the starting point itself", "The 23.6% level, which is the most commonly used ratio", "The 100% level, which always means a complete retracement"], "e": "The 61.8% level (the golden ratio) is considered by many to be the most important Fibonacci retracement level."},
  {"q": "What are retracement levels used for in practice?", "o": ["Exclusively to determine the broker's commission in every single case", "Only to calculate the average daily volume, exclusively", "To determine the market's official trading hours", "To identify possible support/resistance levels within a trend"], "e": "Retracement levels are used to identify possible support/resistance levels during a pullback within a trend."},
  {"q": "Why is applying Fibonacci subjective?", "o": ["Because Fibonacci ratios always change depending on the asset", "It isn't subjective, there is always only a single, objective starting point", "The choice of the starting high/low can differ between traders", "Because the software always draws the levels completely at random"], "e": "Applying Fibonacci is subjective because the choice of the starting high/low can differ between traders."},
  {"q": "Why is a Fibonacci level stronger when it lines up with other signals?", "o": ["It isn't stronger, Fibonacci is always sufficient on its own", "Because such an overlap is always a random, meaningless event", "Because Fibonacci levels never line up with other signals", "The principle of confluence: several independent signals reinforce the level"], "e": "According to the principle of confluence, if a Fibonacci level also lines up with other technical signals, the level becomes more reliable."}]},
"28": {"t": "ATR — Average True Range", "s": "An objective measure of volatility", "cards": [
  {"t": "What is the ATR?", "b": "<p>The <strong style=\"color:#CC66FF\">ATR (Average True Range)</strong> is an indicator that shows how wide price's average trading range (volatility) is over a given period — it signals the MAGNITUDE of movement, not its direction.</p>"},
  {"t": "Why is it useful for placing a stop-loss?", "b": "<p>A stop-loss set using the ATR <strong style=\"color:#CC66FF\">adapts to the given asset's current volatility</strong> — for a high-ATR (more volatile) asset it's worth using a wider stop, so normal \"noise\" doesn't knock you out of a good position prematurely.</p>"},
  {"t": "Why is it useful for position sizing?", "b": "<p>The ATR helps you <strong style=\"color:#CC66FF\">size a position objectively</strong> relative to risk — for a higher-volatility asset, a smaller position size can keep the dollar risk constant.</p>"},
  {"t": "What does the ATR NOT show?", "b": "<p>It's important to understand: the ATR <strong style=\"color:#CC66FF\">doesn't signal direction</strong> — a high ATR can just as easily mean a strong rise as a strong decline. It only measures the magnitude of movement, not its direction.</p>"}],
 "qs": [
  {"q": "What does the ATR measure?", "o": ["The direction and strength of the trend", "Average volatility, an asset's typical daily range of movement", "The direction of price movement", "The speed of momentum"], "e": "The ATR (Average True Range) measures an asset's average volatility, its typical daily price range."},
  {"q": "Why is the ATR useful for determining a stop-loss?", "o": ["Because the ATR is only suited to determining the take-profit, exclusively", "Because the ATR always gives the exact same, unchanging stop level for every asset", "It isn't useful, a stop-loss never depends on volatility in any case", "It helps adjust the stop distance to the current volatility"], "e": "The ATR helps adjust the stop-loss distance to volatility, avoiding a stop that's too tight or too wide."},
  {"q": "Why is a fixed, dollar-based stop distance problematic?", "o": ["Because a fixed stop is always more accurate than an ATR-based stop", "It isn't problematic, it's always the best, simplest solution", "It doesn't adapt to market conditions, risking an early stop-out in volatile markets", "Because a fixed distance never affects risk in any way"], "e": "A fixed, dollar-based stop doesn't adapt to market volatility, and can be too tight in a volatile market."},
  {"q": "What ATR multiplier is often used as a starting point?", "o": ["There is no typical multiplier at all, it must always be chosen at random", "Always exactly 0.1x ATR, which is an extremely tight distance", "Always exactly 100x ATR, which is an extremely wide distance", "2-3x ATR"], "e": "2-3x ATR is a common starting point for determining the stop-loss distance."},
  {"q": "Why does the ATR's value rise during news or volatile events?", "o": ["Because the ATR depends solely on volume, not at all on news", "Larger daily price moves increase the average volatility", "Because the broker manually adjusts the ATR value at such times", "It doesn't rise, the ATR is always a fixed, unchanging value in every case"], "e": "During news or volatile events, larger daily price moves increase the average volatility measured by the ATR."}]}
});

// ---- Part 2: lessons 29–46 ----
Object.assign(window.LESSONS_EN, {
 "29": {
  "t": "Doji and Pin Bar Candlestick Patterns",
  "s": "When a single candle can give a strong signal",
  "cards": [
   {
    "t": "What is a Doji candle?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Doji</strong> is a candle where the open and close are almost identical (the body is extremely small), while there may be longer wicks — it signals indecision, a balance between buyers and sellers.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"12.0\" x2=\"134.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"66.5\" width=\"16\" height=\"3.5\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"23.6\" x2=\"166.0\" y2=\"116.4\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"70.0\" width=\"16\" height=\"2.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Doji pattern: tiny body, open and close nearly equal</p>"
   },
   {
    "t": "What is a Pin Bar (hammer/hanging man)?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Pin Bar</strong> is a small-bodied candle with a long wick on one side — the long wick shows the price tried to move in one direction but was strongly rejected there.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"20.3\" width=\"16\" height=\"8.3\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Bullish Pin Bar (hammer): long lower wick, small body at the top</p>"
   },
   {
    "t": "Why does context matter for these patterns?",
    "b": "<p>A Doji or Pin Bar <strong style=\"color:#CC66FF\">says little</strong> on its own — its significance depends on WHERE it appears (e.g. at the end of a trend or at a support/resistance level it is a much stronger signal than in the middle of a sideways range).</p>"
   },
   {
    "t": "Why wait for confirmation?",
    "b": "<p>Experienced traders rarely enter the moment they see a Doji or Pin Bar — they prefer to <strong style=\"color:#CC66FF\">wait for the next candle to confirm</strong> the direction, reducing the risk of losses from false signals.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises a Doji?",
    "o": [
     "A large-bodied candle with minimal, barely visible wicks on both sides",
     "Two equal-sized candles of the same colour side by side",
     "Just one long straight line with no body or wick",
     "Open and close almost equal, giving an extremely small or zero body"
    ],
    "e": "With a Doji the open and close are almost the same, giving an extremely small or near-zero body."
   },
   {
    "q": "What does a Doji at the end of a trend signal?",
    "o": [
     "Nothing, this pattern never carries real, practical meaning",
     "Indecision and the possibility of a reversal",
     "Always an immediate, sharp trend reversal within the next minute",
     "A strong, clear trend continuation, guaranteed in every case"
    ],
    "e": "A Doji at the end of a trend signals indecision, which can point to a possible reversal."
   },
   {
    "q": "What characterises the Pin Bar pattern?",
    "o": [
     "A small body and a long wick on one side, signalling rejection",
     "Two equal-sized parallel candles placed side by side",
     "Just one straight line with no wick on the chart",
     "A large-bodied candle with no wicks, showing steady strong movement"
    ],
    "e": "A Pin Bar has a small body and a long wick on one side, signalling rejection of that direction."
   },
   {
    "q": "Why is confirmation important with these patterns?",
    "o": [
     "It isn't, on their own they always give a fully sufficient signal",
     "On their own they count as weaker signals; context is needed too",
     "Because these patterns always give a false signal in every case",
     "Because confirmation never improves the quality of a decision"
    ],
    "e": "Doji and Pin Bar patterns are weaker signals on their own, so context and confirmation matter."
   },
   {
    "q": "Why is the signal stronger with high volume?",
    "o": [
     "It shows real market force behind the bounce or rejection",
     "Because volume is relevant only for trendlines",
     "It isn't stronger, volume never affects these patterns' significance",
     "Because with high volume the signal is always false"
    ],
    "e": "High volume shows real market force behind the pattern, confirming its reliability."
   }
  ]
 },
 "30": {
  "t": "Bullish and Bearish Engulfing Patterns",
  "s": "When one candle completely 'swallows' the previous one",
  "cards": [
   {
    "t": "What is a Bullish Engulfing?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Bullish Engulfing</strong> is a two-candle pattern: a smaller red (bearish) candle is followed by a larger green (bullish) candle that completely \"engulfs\" (covers) the previous body — signalling strong buying pressure.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"50.7\" x2=\"134.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"63.6\" width=\"16\" height=\"51.6\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"12.0\" x2=\"166.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"24.9\" width=\"16\" height=\"96.7\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Bullish Engulfing: the green candle fully covers the previous red body</p>"
   },
   {
    "t": "What is a Bearish Engulfing?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Bearish Engulfing</strong> is its mirror image: a smaller green candle is followed by a larger red candle that engulfs it — signalling strong selling pressure.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"12.0\" x2=\"134.0\" y2=\"89.3\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"24.9\" width=\"16\" height=\"51.6\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"12.0\" x2=\"166.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"18.4\" width=\"16\" height=\"96.7\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Bearish Engulfing: the red candle fully covers the previous green body</p>"
   },
   {
    "t": "Why is it a stronger signal than a simple colour change?",
    "b": "<p>The Engulfing pattern is stronger than a mere colour change because the second candle <strong style=\"color:#CC66FF\">completely overrides</strong> the previous period's trading range — signalling a significant shift in sentiment (momentum reversal) within a single period.</p>"
   },
   {
    "t": "When is this pattern most reliable?",
    "b": "<p>The Engulfing pattern is the strongest signal when it appears <strong style=\"color:#CC66FF\">at the end of a clearly visible trend, at an important support/resistance level</strong>, accompanied by high volume — on its own, in the middle of a sideways market, it is far less reliable.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Bullish Engulfing pattern?",
    "o": [
     "Just one long-wicked candle with no body on the chart",
     "Two equal-sized candles of the same colour in a row",
     "A small green candle closely following a big red one",
     "A big green candle that completely engulfs the previous red body"
    ],
    "e": "A Bullish Engulfing is a big green candle that completely engulfs the previous red candle's body."
   },
   {
    "q": "What does a Bearish Engulfing signal?",
    "o": [
     "A possible downward reversal at the end of an uptrend",
     "A continued strong rise over the next days, guaranteed",
     "Bullish continuation within an uptrend",
     "Always an immediate, extreme price drop within the next minute"
    ],
    "e": "A Bearish Engulfing can signal a possible downward reversal, typically appearing at the end of an uptrend."
   },
   {
    "q": "Why is it a stronger signal than a Harami?",
    "o": [
     "The force of the second, big candle shows clearer dominance",
     "It isn't, the two are always exactly equally strong signals",
     "Because a Harami always has a bigger body than an Engulfing",
     "Because the Engulfing never occurs in real market conditions"
    ],
    "e": "With an Engulfing, the force of the big second candle shows clearer dominance than a Harami's weaker signal."
   },
   {
    "q": "Why does volume matter in confirming an Engulfing pattern?",
    "o": [
     "It doesn't, volume never affects this pattern",
     "High volume shows real market force behind the reversal",
     "Because the reversal is stronger on low volume",
     "Because the Engulfing is valid only on low volume"
    ],
    "e": "High volume shows real market force behind the Engulfing pattern, increasing its reliability."
   },
   {
    "q": "Why does it matter that the Engulfing candle 'completely' covers the previous one?",
    "o": [
     "Because partial engulfing always counts as a stronger signal",
     "It doesn't, partial engulfing is just as strong a signal",
     "Full engulfing gives an objective, clear threshold for the pattern's validity",
     "Because full engulfing can never occur in real market data"
    ],
    "e": "Full engulfing gives an objective, clear threshold that separates a valid pattern from a weaker signal."
   }
  ]
 },
 "31": {
  "t": "Types of Intraday Gaps",
  "s": "Not every price gap is the same",
  "cards": [
   {
    "t": "What is a gap?",
    "b": "<p>A <strong style=\"color:#CC66FF\">gap</strong> forms when a period's opening price differs significantly from the previous period's close, leaving an empty range on the chart.</p>"
   },
   {
    "t": "Breakaway gap",
    "b": "<p>A <strong style=\"color:#CC66FF\">breakaway gap</strong> appears when an important level is broken (e.g. at the end of a long consolidation), often with high volume — it can signal the start of a new trend.</p>"
   },
   {
    "t": "Exhaustion gap",
    "b": "<p>An <strong style=\"color:#CC66FF\">exhaustion gap</strong> appears at the END of a long, tiring trend — many mistake it for continuation, yet it often signals the trend's exhaustion and an approaching reversal.</p>"
   },
   {
    "t": "The concept of a gap fill",
    "b": "<p>A \"<strong style=\"color:#CC66FF\">gap fill</strong>\" is when the price comes back and \"fills\" the earlier gap. Many traders watch whether a gap gets filled, because it can give important information about the real strength of the move.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is a gap?",
    "o": [
     "The average daily volume",
     "The length of the trading day",
     "The mandatory upper limit on the number of daily trades",
     "When the opening price differs significantly from the previous close"
    ],
    "e": "A gap forms when the opening price differs significantly from the previous period's close."
   },
   {
    "q": "What can a breakaway gap signal?",
    "o": [
     "Always a false signal",
     "Always the end of the trend",
     "A break of an important level, the start of a new trend",
     "Nothing, it's just chance"
    ],
    "e": "A breakaway gap appears when an important level is broken, signalling a new trend."
   },
   {
    "q": "What can an exhaustion gap signal?",
    "o": [
     "Always an immediate rise",
     "It has no meaning",
     "The trend's exhaustion and an approaching reversal",
     "Always a strengthening of the trend"
    ],
    "e": "An exhaustion gap appears at the end of a long trend, signalling exhaustion."
   },
   {
    "q": "What does 'gap fill' mean?",
    "o": [
     "The gap disappears permanently",
     "The name of the daily close",
     "The price comes back and fills the earlier gap",
     "The gap widening the next day"
    ],
    "e": "A gap fill means the price returns and fills the gap that formed earlier."
   },
   {
    "q": "Why do traders watch whether a gap gets filled?",
    "o": [
     "It's only interesting for aesthetic reasons",
     "Because every gap must be filled",
     "It doesn't matter",
     "It can reveal the real strength of the move"
    ],
    "e": "Watching whether a gap fills can reveal the strength and durability of the underlying move."
   }
  ]
 },
 "42": {
  "t": "Recognising the Head and Shoulders Pattern",
  "s": "A close look at the three-peak reversal pattern",
  "cards": [
   {
    "t": "The three parts: left shoulder, head, right shoulder",
    "b": "<p>The <strong style=\"color:#CC66FF\">Head and Shoulders</strong> pattern consists of three peaks: a lower peak (left shoulder), a higher middle peak (head), then another lower peak (right shoulder).</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"38.0\" y1=\"96.9\" x2=\"38.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"30.0\" y=\"102.5\" width=\"16\" height=\"22.6\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"70.0\" y1=\"91.2\" x2=\"70.0\" y2=\"108.2\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"62.0\" y=\"96.9\" width=\"16\" height=\"5.7\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"102.0\" y1=\"40.3\" x2=\"102.0\" y2=\"99.7\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"94.0\" y=\"46.0\" width=\"16\" height=\"50.9\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"134.0\" y1=\"34.6\" x2=\"134.0\" y2=\"68.6\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"46.0\" width=\"16\" height=\"17.0\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"17.7\" x2=\"166.0\" y2=\"65.8\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"23.3\" width=\"16\" height=\"39.6\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"198.0\" y1=\"12.0\" x2=\"198.0\" y2=\"54.4\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"190.0\" y=\"23.3\" width=\"16\" height=\"25.5\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"230.0\" y1=\"40.3\" x2=\"230.0\" y2=\"82.7\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"222.0\" y=\"48.8\" width=\"16\" height=\"28.3\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"262.0\" y1=\"71.4\" x2=\"262.0\" y2=\"96.9\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"254.0\" y=\"77.1\" width=\"16\" height=\"14.1\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Classic head and shoulders: left shoulder – head (highest) – right shoulder</p>"
   },
   {
    "t": "The role of the neckline",
    "b": "<p>The <strong style=\"color:#CC66FF\">neckline</strong> is the line connecting the two lows (the troughs between the shoulders) — the pattern is confirmed when the price convincingly breaks this line downwards.</p>"
   },
   {
    "t": "Why is it a reversal signal?",
    "b": "<p>The pattern shows the uptrend reaching <strong style=\"color:#CC66FF\">ever weaker peaks</strong> (the right shoulder is lower than the head), signalling the gradual exhaustion of buying pressure.</p>"
   },
   {
    "t": "Inverse Head and Shoulders",
    "b": "<p>There is also an <strong style=\"color:#CC66FF\">inverted version</strong> (Inverse Head and Shoulders), which appears at the end of a downtrend and can signal a bullish reversal — the mirror image of the classic pattern.</p>"
   }
  ],
  "qs": [
   {
    "q": "What does the Head and Shoulders pattern consist of?",
    "o": [
     "Four equal-sized peaks of the same height in a row",
     "Two equal-sized peaks with a deeper trough between them",
     "Three peaks, with the middle one (the 'head') the highest",
     "Just one standalone peak in the whole chart pattern"
    ],
    "e": "Head and Shoulders consists of three peaks, with the middle one (the 'head') the highest of the three."
   },
   {
    "q": "What is the role of the neckline?",
    "o": [
     "A line connecting the head's peak with the right shoulder's peak",
     "None, it's only an aesthetic, decorative element on the chart",
     "Merely a standalone measure of average daily volume",
     "The line joining the shoulders' lows; breaking it strengthens the signal"
    ],
    "e": "The neckline joins the two shoulders' lows, and breaking it confirms the reversal signal."
   },
   {
    "q": "What does this pattern typically signal?",
    "o": [
     "Nothing — head-and-shoulders shapes are pure chart noise",
     "Always an immediate, extreme rise within the next minute",
     "A downward reversal, typically at the top of an uptrend",
     "A continued strong rise over the next period, guaranteed"
    ],
    "e": "Head and Shoulders typically signals a possible downward reversal, appearing at the end of an uptrend."
   },
   {
    "q": "Why does volume matter when the neckline breaks?",
    "o": [
     "Because the break is more reliable on low volume",
     "Because volume is relevant only for candlestick patterns",
     "It doesn't — volume is irrelevant to neckline breaks",
     "High volume can confirm the break is genuine and reliable"
    ],
    "e": "High volume on the neckline break can confirm the break is genuine and the signal reliable."
   },
   {
    "q": "What is an Inverse Head and Shoulders?",
    "o": [
     "A technical indicator that tracks the daily average price precisely",
     "The market's official, pre-announced close at the same time every day",
     "Exactly the same as the classic pattern in every respect",
     "The mirror image of the pattern, at the end of a downtrend, with a bullish signal"
    ],
    "e": "Inverse Head and Shoulders is the classic pattern's mirror image, at the end of a downtrend, with a bullish signal."
   }
  ]
 },
 "43": {
  "t": "Recognising Double Tops and Double Bottoms",
  "s": "When the market tries the same level twice",
  "cards": [
   {
    "t": "What is a Double Top?",
    "b": "<p>A <strong style=\"color:#CC66FF\">double top</strong> forms when the price reaches a similar high level twice but bounces back both times — drawing a shape like the letter \"M\".</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"54.0\" y1=\"49.4\" x2=\"54.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"46.0\" y=\"56.9\" width=\"16\" height=\"67.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"86.0\" y1=\"41.9\" x2=\"86.0\" y2=\"86.8\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"78.0\" y=\"56.9\" width=\"16\" height=\"22.5\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"118.0\" y1=\"12.0\" x2=\"118.0\" y2=\"83.1\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"19.5\" width=\"16\" height=\"59.9\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"49.4\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"19.5\" width=\"16\" height=\"22.5\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"30.7\" x2=\"182.0\" y2=\"79.4\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"41.9\" width=\"16\" height=\"29.9\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"214.0\" y1=\"19.5\" x2=\"214.0\" y2=\"75.6\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"206.0\" y=\"27.0\" width=\"16\" height=\"44.9\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"246.0\" y1=\"19.5\" x2=\"246.0\" y2=\"68.1\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"238.0\" y=\"27.0\" width=\"16\" height=\"33.7\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Double top: two peaks of similar height with a deeper trough between them</p>"
   },
   {
    "t": "What is a Double Bottom?",
    "b": "<p>A <strong style=\"color:#CC66FF\">double bottom</strong> is its mirror image: the price reaches a similar low level twice, bouncing back both times — drawing a shape like the letter \"W\", as a bullish signal.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"54.0\" y1=\"12.0\" x2=\"54.0\" y2=\"71.9\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"46.0\" y=\"15.7\" width=\"16\" height=\"48.6\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"86.0\" y1=\"56.9\" x2=\"86.0\" y2=\"109.3\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"78.0\" y=\"64.4\" width=\"16\" height=\"37.4\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"118.0\" y1=\"90.6\" x2=\"118.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"101.8\" width=\"16\" height=\"18.7\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"71.9\" x2=\"150.0\" y2=\"124.3\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"79.4\" width=\"16\" height=\"41.2\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"75.6\" x2=\"182.0\" y2=\"120.5\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"79.4\" width=\"16\" height=\"33.7\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"214.0\" y1=\"83.1\" x2=\"214.0\" y2=\"116.8\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"206.0\" y=\"90.6\" width=\"16\" height=\"22.5\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"246.0\" y1=\"34.5\" x2=\"246.0\" y2=\"94.3\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"238.0\" y=\"41.9\" width=\"16\" height=\"48.6\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Double bottom: two lows of similar depth with a higher peak between them</p>"
   },
   {
    "t": "Why wait for confirmation?",
    "b": "<p>The pattern can only be considered confirmed when the price <strong style=\"color:#CC66FF\">breaks the intermediate peak/low</strong> (the \"neckline\") — two similar levels on their own don't guarantee a reversal.</p>"
   },
   {
    "t": "Why does weakening volume on the second peak/bottom matter?",
    "b": "<p>If <strong style=\"color:#CC66FF\">volume is lower</strong> at the second peak/bottom than at the first, it can confirm that the underlying momentum is fading, increasing the probability of a reversal.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Double Top pattern?",
    "o": [
     "A line rising continuously and straight without stopping",
     "Two peaks of similar height with a low between them",
     "Three equal-sized peaks of the same height in a row",
     "Just one standalone peak in the whole chart pattern throughout"
    ],
    "e": "A Double Top consists of two peaks of similar height with a low (trough) between them."
   },
   {
    "q": "What does the Double Bottom pattern signal?",
    "o": [
     "Always an immediate, extreme drop within the next minute",
     "A strong continuation of the downtrend",
     "A continued strong fall over the next period, guaranteed",
     "A possible upward reversal at the end of a downtrend"
    ],
    "e": "A Double Bottom can signal a possible upward reversal, typically at the end of a downtrend."
   },
   {
    "q": "Why does it matter that the two peaks/bottoms are of similar height?",
    "o": [
     "Because a large difference always gives a stronger, more reliable signal",
     "It doesn't, any different height is always acceptable",
     "Because similar heights can never occur in real market data",
     "It confirms the level resisted the move twice"
    ],
    "e": "Peaks/bottoms of similar height confirm that the level resisted the price move twice."
   },
   {
    "q": "What is the role of the intermediate low/peak (neckline)?",
    "o": [
     "It marks the pattern's highest point",
     "Breaking it confirms the validity of the reversal pattern",
     "It's just decoration; the breakout direction is independent of it",
     "It only shows the pattern's symmetry, without meaning"
    ],
    "e": "Breaking the intermediate level (neckline) confirms the validity of the Double Top/Bottom reversal signal."
   },
   {
    "q": "Why is confirmation needed with this pattern too?",
    "o": [
     "It isn't, the pattern on its own is always a fully sufficient signal",
     "Like every chart pattern, it isn't 100% reliable on its own",
     "Because this pattern always gives a false, misleading signal",
     "Because confirmation never improves decision quality in any case"
    ],
    "e": "As with every chart pattern, confirmation matters, since none is 100% reliable on its own."
   }
  ]
 },
 "44": {
  "t": "Bull Flag and Bear Flag Patterns",
  "s": "A short pause after a strong move before it continues",
  "cards": [
   {
    "t": "What is a Bull Flag?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Bull Flag</strong> is a short, slightly downward or sideways consolidation (the \"flag\") after a strong rise (the \"pole\") — it typically continues upwards, in the earlier direction.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"38.0\" y1=\"113.5\" x2=\"38.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"30.0\" y=\"117.1\" width=\"16\" height=\"3.6\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"70.0\" y1=\"66.4\" x2=\"70.0\" y2=\"120.8\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"62.0\" y=\"73.6\" width=\"16\" height=\"43.5\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"102.0\" y1=\"12.0\" x2=\"102.0\" y2=\"77.2\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"94.0\" y=\"19.2\" width=\"16\" height=\"54.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"134.0\" y1=\"15.6\" x2=\"134.0\" y2=\"37.4\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"19.2\" width=\"16\" height=\"10.9\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"26.5\" x2=\"166.0\" y2=\"48.2\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"30.1\" width=\"16\" height=\"10.9\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"198.0\" y1=\"33.8\" x2=\"198.0\" y2=\"55.5\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"190.0\" y=\"41.0\" width=\"16\" height=\"7.2\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"230.0\" y1=\"37.4\" x2=\"230.0\" y2=\"59.1\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"222.0\" y=\"44.6\" width=\"16\" height=\"3.6\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"262.0\" y1=\"30.1\" x2=\"262.0\" y2=\"48.2\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"254.0\" y=\"37.4\" width=\"16\" height=\"7.2\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Bull Flag: after a strong pole (rise), a gentle downward-sloping consolidation</p>"
   },
   {
    "t": "What is a Bear Flag?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Bear Flag</strong> is its mirror image: a short, slightly upward or sideways consolidation after a strong fall (\"pole\"), which typically continues downwards.</p>"
   },
   {
    "t": "Why does falling volume in the flag phase matter?",
    "b": "<p>During the flag consolidation <strong style=\"color:#CC66FF\">volume typically falls</strong> — showing the market is just catching its breath after the big move, not a real trend change.</p>"
   },
   {
    "t": "Where is the typical entry point?",
    "b": "<p>Many traders enter <strong style=\"color:#CC66FF\">on the break of the flag's upper (Bull Flag) or lower (Bear Flag) trendline</strong>, expecting the move to continue in the pole's direction.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Bull Flag pattern?",
    "o": [
     "A slow, U-shaped rounding followed by a sharp fall",
     "Four equal-sized candles of the same height in a row",
     "A sharp rise (pole), then a gently sloping, tight consolidation",
     "A sharp fall, then a long, slow, directionless consolidation throughout"
    ],
    "e": "A Bull Flag consists of a sharp rise (pole) followed by a gently sloping, tight consolidation flag."
   },
   {
    "q": "What does a Bull Flag breakout typically signal?",
    "o": [
     "The end of the trend and a sideways phase",
     "Continuation of the earlier upward move",
     "A permanent, complete reversal downwards, always guaranteed",
     "The end of the earlier rise and a turn down"
    ],
    "e": "A Bull Flag breakout typically signals continuation of the earlier strong upward move."
   },
   {
    "q": "Why does volume typically fall during the flag phase?",
    "o": [
     "Because the market is officially closed during the flag phase",
     "Fewer active participants trade during the pause",
     "Because the broker deliberately restricts trading at such times",
     "It doesn't fall, it always rises steadily during consolidation"
    ],
    "e": "During the flag (consolidation) phase volume typically falls because there are fewer active participants."
   },
   {
    "q": "What is a Bear Flag?",
    "o": [
     "A symmetrical triangle with no trend",
     "A rising flag that appears after a strong rise",
     "The Bull Flag's mirror image: a sharp fall, then a slightly rising consolidation",
     "Exactly the same as a Bull Flag in every respect"
    ],
    "e": "A Bear Flag mirrors the Bull Flag: after a sharp fall comes a slightly rising, tight consolidation."
   },
   {
    "q": "Why does the length of the pole matter for estimating a target?",
    "o": [
     "Because the target always equals the flag's width exactly",
     "Many project the pole's length from the breakout to estimate the target",
     "It doesn't, the target is always a fixed, predetermined value",
     "Because the pole's length affects only volume, not the target"
    ],
    "e": "Many project the initial pole's length from the breakout point to estimate a possible target."
   }
  ]
 },
 "45": {
  "t": "The Stochastic Oscillator",
  "s": "Another momentum gauge, with different logic from the RSI",
  "cards": [
   {
    "t": "What is the Stochastic Oscillator?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Stochastic Oscillator</strong> is a 0–100 momentum indicator that measures where the closing price sits between the highest and lowest prices of a given period.</p>"
   },
   {
    "t": "The %K and %D lines",
    "b": "<p>The indicator has two lines: <strong style=\"color:#CC66FF\">%K (faster) and %D (a smoothed average of %K, slower)</strong> — their crossovers often serve as trading signals.</p>"
   },
   {
    "t": "Overbought and oversold zones",
    "b": "<p>Traditionally <strong style=\"color:#CC66FF\">above 80 signals overbought, below 20 oversold</strong> — similar to the RSI, but the Stochastic reacts faster and more sensitively to short-term price changes.</p>"
   },
   {
    "t": "How does it really differ from the RSI?",
    "b": "<p>While the RSI measures the <strong style=\"color:#CC66FF\">speed and size</strong> of price changes, the Stochastic looks at where the close sits within the range — so the Stochastic often signals earlier, but more noisily, than the RSI.</p>"
   }
  ],
  "qs": [
   {
    "q": "What does the Stochastic Oscillator measure?",
    "o": [
     "The monthly total change in a company's market cap",
     "The relationship between volume and price",
     "The closing price's position within the recent price range",
     "The broker's exact daily commission in forints"
    ],
    "e": "The Stochastic measures where the closing price sits within the recent price range."
   },
   {
    "q": "What range does its value move in?",
    "o": [
     "Only positive integers, with no upper limit",
     "Always exactly zero, a fixed value that never changes",
     "Between -50 and +50",
     "Between 0 and 100, on the Stochastic's own scale"
    ],
    "e": "The Stochastic's value moves between 0 and 100."
   },
   {
    "q": "What traditionally signals an overbought state on the Stochastic Oscillator?",
    "o": [
     "A value of exactly 50, which is the midpoint",
     "A value below 20, which means a low level",
     "A negative value, which theoretically can never occur",
     "A value above 80"
    ],
    "e": "Traditionally a Stochastic value above 80 is considered overbought."
   },
   {
    "q": "What is the relationship between the %K and %D lines?",
    "o": [
     "There's never any connection between them at all",
     "%D is a smoothed, moving-average version of %K",
     "Only one line really exists, the other is fictional",
     "%K is always double %D at every moment"
    ],
    "e": "The %D line is a smoothed, moving-average version of the %K line."
   },
   {
    "q": "When can the Stochastic give more reliable signals?",
    "o": [
     "In the middle of a strong, one-directional trend, continuously",
     "In a sideways, range-bound market where extremes often reverse",
     "Only when the market is fully closed that day",
     "It never gives reliable signals in any market conditions"
    ],
    "e": "The Stochastic can give more reliable signals in a sideways, range-bound market."
   }
  ]
 },
 "46": {
  "t": "Multi-Timeframe Analysis",
  "s": "Why you shouldn't look at just one chart",
  "cards": [
   {
    "t": "What is multi-timeframe analysis?",
    "b": "<p><strong style=\"color:#CC66FF\">Multi-timeframe analysis</strong> means examining the same asset on several different timeframes (e.g. daily, 1-hour, 5-minute) before making a decision.</p>"
   },
   {
    "t": "Why does understanding the 'bigger picture' matter?",
    "b": "<p>A <strong style=\"color:#CC66FF\">signal seen on a short timeframe (e.g. 1-minute)</strong> is far more reliable if it agrees with the main trend on a longer timeframe (e.g. daily) — short-term signals against the trend are riskier.</p>"
   },
   {
    "t": "Typical approach: top-down",
    "b": "<p>Many experienced traders <strong style=\"color:#CC66FF\">start with the longer timeframe</strong> (identifying the general trend and key levels), then move to ever shorter timeframes to find precise entry timing.</p>"
   },
   {
    "t": "Why can watching too many timeframes at once cause confusion?",
    "b": "<p>If you try to weigh <strong style=\"color:#CC66FF\">too many conflicting signals</strong> across different timeframes at once, you can easily fall into \"analysis paralysis\" — it's worth limiting yourself to 2–3 timeframes.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the essence of multi-timeframe analysis?",
    "o": [
     "Examining several timeframes together to understand the bigger picture",
     "Analysing a single timeframe in as much minute-by-minute detail as possible",
     "Solely the aggregate total of daily trading volume",
     "Examining only the single shortest timeframe in every case"
    ],
    "e": "Multi-timeframe analysis means examining several timeframes together to understand the bigger market picture."
   },
   {
    "q": "Why is it important to look at the higher timeframe too?",
    "o": [
     "Because the law requires every trader to use the daily chart",
     "It helps avoid overlooking an important, bigger level",
     "It doesn't matter, only the trading timeframe really counts",
     "Because the higher timeframe always automatically overrides the shorter one"
    ],
    "e": "Checking the higher timeframe helps avoid overlooking an important, larger-scale level."
   },
   {
    "q": "Why is a level stronger if it shows on several timeframes?",
    "o": [
     "Several traders with different horizons may watch the same level",
     "Because shorter timeframes always show more accurate levels",
     "Because a multi-timeframe level is always a mere coincidence",
     "It isn't stronger, it's equally significant on every timeframe regardless"
    ],
    "e": "A level visible on several timeframes is stronger because a wider range of traders with different horizons may watch it."
   },
   {
    "q": "What practical approach do many recommend?",
    "o": [
     "Looking only at the shortest timeframe, ignoring everything else",
     "Finding the trend on a higher timeframe and the precise entry on a lower one",
     "Looking only at the highest timeframe and basing the entry on it too",
     "Switching timeframes at random, without analysis or logic"
    ],
    "e": "Many identify the main trend on a higher timeframe, then look for a precise entry on a lower one."
   },
   {
    "q": "Which principle learned earlier is this technique a special case of?",
    "o": [
     "The principle of confluence",
     "The Kelly Criterion, which is solely about bet sizing",
     "The daily loss limit, which is about risk management",
     "The broker's execution model, which is about fees"
    ],
    "e": "Multi-timeframe analysis is a special case of confluence, where timeframes rather than indicators confirm each other."
   }
  ]
 }
});

// ---- Part 3: lessons 47–78 ----
Object.assign(window.LESSONS_EN, {
 "47": {
  "t": "Tape Reading and Order Flow Basics",
  "s": "Reading raw order data, without a chart",
  "cards": [
   {
    "t": "What is tape reading?",
    "b": "<p><strong style=\"color:#CC66FF\">Tape reading</strong> means watching real-time trades (time & sales) — who sold/bought how much, when and at what price — reading raw market activity without a chart.</p>"
   },
   {
    "t": "What is order flow?",
    "b": "<p><strong style=\"color:#CC66FF\">Order flow</strong> analysis examines how orders arrive and get filled in real time — it helps judge whether buying or selling pressure dominates at a given moment.</p>"
   },
   {
    "t": "Why is this skill hard to master?",
    "b": "<p>Tape reading demands <strong style=\"color:#CC66FF\">extremely fast, intense pattern recognition</strong> — many experienced traders spend years learning the \"language\" of order flow before gaining truly usable knowledge from it.</p>"
   },
   {
    "t": "Why does it matter as a complement to technical analysis?",
    "b": "<p>While chart-based analysis shows the <strong style=\"color:#CC66FF\">past</strong> price, tape reading can reveal real buying/selling pressure <strong style=\"color:#CC66FF\">right now</strong>, before it even shows up on the chart.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is tape reading?",
    "o": [
     "Reading a company's annual report",
     "Analysing chart patterns",
     "The simple difference between the daily open and close",
     "Watching real-time trades (time & sales)"
    ],
    "e": "Tape reading means watching real-time trades: who traded how much, and when."
   },
   {
    "q": "What does order flow analysis examine?",
    "o": [
     "Only the daily closing price",
     "The contents of the company's quarterly report",
     "How orders arrive and get filled in real time",
     "The company's market capitalisation"
    ],
    "e": "Order flow analysis examines how orders arrive and get filled in real time."
   },
   {
    "q": "Why is tape reading hard to master?",
    "o": [
     "It needs fast, intense pattern recognition and can take years",
     "Because it's banned on most platforms",
     "Because it's merely a theoretical concept",
     "It isn't hard, it comes instantly"
    ],
    "e": "Tape reading requires fast, intense pattern recognition that many spend years learning."
   },
   {
    "q": "Why is it a useful complement to chart analysis?",
    "o": [
     "It only shows historical data",
     "It's only useful for long-term investors",
     "It can show real pressure right now, before it appears on the chart",
     "It isn't useful, it's needless"
    ],
    "e": "Tape reading can show real buying/selling pressure in the present moment, ahead of the chart."
   },
   {
    "q": "What does 'time & sales' data mean?",
    "o": [
     "The year the listed firm was established",
     "The broker's opening hours",
     "The day's opening and closing times",
     "A real-time list of trades: time, price, quantity"
    ],
    "e": "'Time & sales' is a real-time list of trades: time, price and quantity."
   }
  ]
 },
 "58": {
  "t": "The Cup and Handle Pattern",
  "s": "The cup and the handle — a continuation pattern",
  "cards": [
   {
    "t": "What is a Cup and Handle?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Cup and Handle</strong> is a continuation pattern: a rounded, U-shaped dip (the cup) followed by a smaller, slightly downward-sloping consolidation (the handle) before the trend continues upwards.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"6.0\" y1=\"16.3\" x2=\"6.0\" y2=\"42.1\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"-2.0\" y=\"20.6\" width=\"16\" height=\"12.9\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"38.0\" y1=\"29.2\" x2=\"38.0\" y2=\"85.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"30.0\" y=\"33.5\" width=\"16\" height=\"43.0\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"70.0\" y1=\"72.1\" x2=\"70.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"62.0\" y=\"76.4\" width=\"16\" height=\"43.0\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"102.0\" y1=\"85.0\" x2=\"102.0\" y2=\"123.7\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"94.0\" y=\"93.6\" width=\"16\" height=\"25.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"134.0\" y1=\"55.0\" x2=\"134.0\" y2=\"97.9\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"63.6\" width=\"16\" height=\"30.1\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"29.2\" x2=\"166.0\" y2=\"67.9\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"37.8\" width=\"16\" height=\"25.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"198.0\" y1=\"20.6\" x2=\"198.0\" y2=\"46.4\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"190.0\" y=\"29.2\" width=\"16\" height=\"8.6\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"230.0\" y1=\"24.9\" x2=\"230.0\" y2=\"55.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"222.0\" y=\"29.2\" width=\"16\" height=\"17.2\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"262.0\" y1=\"37.8\" x2=\"262.0\" y2=\"63.6\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"254.0\" y=\"46.4\" width=\"16\" height=\"8.6\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"294.0\" y1=\"12.0\" x2=\"294.0\" y2=\"59.3\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"286.0\" y=\"20.6\" width=\"16\" height=\"34.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Cup and Handle: rounded U-shape (cup), then a smaller pullback (handle)</p>"
   },
   {
    "t": "Why does the rounded shape matter?",
    "b": "<p>The cup's <strong style=\"color:#CC66FF\">rounded, not V-shaped</strong> form shows that selling pressure faded gradually and buying pressure then built gradually — not a sudden panic reversal.</p>"
   },
   {
    "t": "The role of the \"handle\"",
    "b": "<p>The <strong style=\"color:#CC66FF\">handle</strong> is a short, mild pullback after the cup's right rim — it \"shakes out\" impatient traders before the real breakout happens.</p>"
   },
   {
    "t": "Where is the typical entry point?",
    "b": "<p>Many traders enter <strong style=\"color:#CC66FF\">on the break of the handle's upper trendline</strong>, expecting a breakout above the cup's rim (the earlier resistance).</p>"
   }
  ],
  "qs": [
   {
    "q": "What does the Cup and Handle pattern consist of?",
    "o": [
     "Just a single sharp, instant peak in the whole chart pattern",
     "Two equal-sized parallel horizontal lines side by side",
     "A V-shaped dip and a sharp peak",
     "A rounded, U-shaped dip followed by a smaller pullback"
    ],
    "e": "Cup and Handle consists of a rounded, U-shaped dip (cup) followed by a smaller pullback (handle)."
   },
   {
    "q": "What does the breakout after the handle typically signal?",
    "o": [
     "A strong bearish reversal",
     "A permanent reversal of the trend downwards",
     "The end of the rise and a drop below the cup",
     "Continuation of the rise that preceded the cup"
    ],
    "e": "The breakout after the handle typically signals continuation of the upward move that preceded the cup."
   },
   {
    "q": "Why does it matter that the handle's pullback is shallow, not deep?",
    "o": [
     "A deep pullback can weaken the pattern's validity and reliability",
     "It doesn't, the handle's depth never affects the signal",
     "Because the handle's depth is purely an aesthetic, decorative matter",
     "Because a deeper handle always gives a stronger, more reliable signal"
    ],
    "e": "An overly deep handle pullback can weaken the pattern's validity, raising the chance of failure."
   },
   {
    "q": "What should you do if the pattern doesn't complete as expected?",
    "o": [
     "Keep waiting for completion, for any number of weeks, indefinitely",
     "Automatically increase position size to compensate for the delay",
     "Accept the failure at a predefined invalidation point",
     "Ignore the signs of failure and continue the plan unchanged"
    ],
    "e": "Accept the failure at a predefined invalidation point and exit the position with discipline."
   },
   {
    "q": "Why does volume matter at the breakout for this pattern too?",
    "o": [
     "Because the cup's shape is cleaner on low volume",
     "Because volume doesn't matter for this pattern",
     "High volume can confirm the breakout is genuine and lasting",
     "Because the breakout is more reliable on low volume"
    ],
    "e": "High volume at the breakout can confirm it is genuine and that the move will last."
   }
  ]
 },
 "59": {
  "t": "Wedge Patterns",
  "s": "Rising and falling wedges — when they signal continuation, when reversal",
  "cards": [
   {
    "t": "What is a Rising Wedge?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Rising Wedge</strong> is a narrowing, upward-sloping formation where both highs and lows rise, but the lows rise faster — this is often a BEARISH signal, even in an uptrend.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"70.0\" y1=\"101.2\" x2=\"70.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"62.0\" y=\"105.7\" width=\"16\" height=\"17.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"102.0\" y1=\"70.0\" x2=\"102.0\" y2=\"110.2\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"94.0\" y=\"78.9\" width=\"16\" height=\"26.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"134.0\" y1=\"52.2\" x2=\"134.0\" y2=\"87.8\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"61.1\" width=\"16\" height=\"17.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"34.3\" x2=\"166.0\" y2=\"65.5\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"43.2\" width=\"16\" height=\"17.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"198.0\" y1=\"20.9\" x2=\"198.0\" y2=\"47.7\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"190.0\" y=\"29.8\" width=\"16\" height=\"13.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"230.0\" y1=\"12.0\" x2=\"230.0\" y2=\"38.8\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"222.0\" y=\"20.9\" width=\"16\" height=\"8.9\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Rising Wedge: narrowing, upward-sloping formation — can often signal a drop</p>"
   },
   {
    "t": "What is a Falling Wedge?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Falling Wedge</strong> is its mirror image: a narrowing, downward-sloping formation that is often a BULLISH signal, even in a downtrend.</p>"
   },
   {
    "t": "Why is the signal opposite to the apparent direction?",
    "b": "<p>With wedges the <strong style=\"color:#CC66FF\">narrowing range signals fading momentum</strong> — in a Rising Wedge the rise happens with ever less force, which can foreshadow a reversal soon.</p>"
   },
   {
    "t": "When is this signal most reliable?",
    "b": "<p>A wedge is most reliable when <strong style=\"color:#CC66FF\">falling volume accompanies its formation</strong>, followed by increased volume confirming the breakout — this supports the momentum-exhaustion theory.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises a Wedge pattern?",
    "o": [
     "Just one standalone straight line in the whole chart pattern",
     "Two converging trendlines that slope in the same direction",
     "Two parallel horizontal trendlines",
     "Two parallel horizontal lines that never meet"
    ],
    "e": "A Wedge is characterised by two converging trendlines sloping in the same direction."
   },
   {
    "q": "What does a rising wedge typically signal?",
    "o": [
     "A certain continuation of the existing rise",
     "An acceleration of the rise",
     "The uptrend accelerating and strengthening",
     "A possible downward reversal, despite its upward slope"
    ],
    "e": "Despite its upward slope, a rising wedge often signals a possible downward reversal, with weakening momentum."
   },
   {
    "q": "Why does volume typically fall while a wedge forms?",
    "o": [
     "It can reflect declining market conviction during the converging move",
     "Because the broker restricts trading during a wedge",
     "It doesn't fall, it always rises steadily while a wedge forms",
     "Because the market is officially closed while the wedge forms"
    ],
    "e": "Falling volume during a wedge can reflect declining conviction and fading momentum."
   },
   {
    "q": "How does a Wedge differ from a Triangle?",
    "o": [
     "Both wedge lines slope the same way; in a Triangle this can differ",
     "No meaningful difference, they are practically the same pattern",
     "A Wedge is always much larger than any Triangle",
     "Triangles never occur in real market conditions"
    ],
    "e": "In a Wedge both lines slope the same way, whereas in a Triangle this can differ."
   },
   {
    "q": "Why is it important to wait for the breakout direction with this pattern?",
    "o": [
     "The wedge's slope alone can mislead about the actual breakout direction",
     "It isn't, the breakout direction can always be predicted exactly in advance",
     "Because the breakout always goes the same way as the wedge's slope",
     "Because volume always clearly signals the breakout direction in advance"
    ],
    "e": "The wedge's slope alone can be misleading, so it's worth waiting for the actual breakout direction."
   }
  ]
 },
 "60": {
  "t": "Three White Soldiers and Three Black Crows",
  "s": "Three consecutive candles as a strong signal",
  "cards": [
   {
    "t": "What is Three White Soldiers?",
    "b": "<p><strong style=\"color:#CC66FF\">Three White Soldiers</strong> consists of three consecutive long-bodied green candles, each closing higher than the last, with small wicks — signalling strong, sustained buying pressure.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"87.2\" x2=\"118.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"90.4\" width=\"16\" height=\"34.5\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"49.6\" x2=\"150.0\" y2=\"93.5\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"52.8\" width=\"16\" height=\"37.6\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"12.0\" x2=\"182.0\" y2=\"55.9\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"15.1\" width=\"16\" height=\"37.6\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Three White Soldiers: three consecutive strong green candles</p>"
   },
   {
    "t": "What is Three Black Crows?",
    "b": "<p><strong style=\"color:#CC66FF\">Three Black Crows</strong> is its mirror image: three consecutive long-bodied red candles, each closing lower — signalling strong, sustained selling pressure.</p>"
   },
   {
    "t": "Why is it a strong signal compared to single candles?",
    "b": "<p>While one strong candle shows only momentary momentum, <strong style=\"color:#CC66FF\">three consecutive candles in the same direction</strong> signal sustained, convincing momentum, not just a temporary spike.</p>"
   },
   {
    "t": "Why be careful with this pattern too?",
    "b": "<p>After such a strong three-candle run, <strong style=\"color:#CC66FF\">short-term overbought/oversold conditions</strong> often develop — it's worth waiting for a small consolidation before betting on continuation, to avoid entering right at the top/bottom of the move.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Three White Soldiers pattern?",
    "o": [
     "Three consecutive large green candles, each closing higher",
     "Three consecutive red candles, each closing lower",
     "A pair of matching candles of one colour placed next to each other",
     "Just one standalone candle in the whole chart pattern throughout"
    ],
    "e": "Three White Soldiers consists of three consecutive large-bodied green candles, each closing higher."
   },
   {
    "q": "What does the Three Black Crows pattern signal?",
    "o": [
     "Bullish continuation and strengthening buying",
     "Strong bullish momentum and upward continuation",
     "A bullish reversal at the end of a downtrend",
     "Strong, sustained bearish momentum and a possible downward reversal"
    ],
    "e": "Three Black Crows signals strong, sustained bearish momentum, with a possible downward reversal."
   },
   {
    "q": "Why is this pair of patterns a strong signal?",
    "o": [
     "Three consecutive large candles in the same direction show strong dominance",
     "It isn't strong, it's an insignificant pattern often safely ignored",
     "Because it always signals an immediate, guaranteed trend reversal",
     "Because it's just chart decoration with no real meaning at all"
    ],
    "e": "Three consecutive large-bodied candles in the same direction show strong, clear market dominance."
   },
   {
    "q": "Why be careful if the pattern forms too quickly?",
    "o": [
     "Because fast formation always guarantees a longer-term trend",
     "Because speed never affects the pattern's real reliability",
     "No need for caution, the faster the more reliable the signal",
     "After a too-fast, parabolic move a correction can come sooner"
    ],
    "e": "If the pattern forms too fast, with a parabolic move, a correction may come sooner."
   },
   {
    "q": "Why does the presence of short wicks matter in this pattern?",
    "o": [
     "It doesn't, wick length never matters for this pattern",
     "Short wicks show strong, sustained dominance through the whole period",
     "Because wick length affects only volume, nothing else",
     "Because long wicks always give a stronger signal than short ones"
    ],
    "e": "Short wicks show that one side (buyers or sellers) dominated throughout the whole period."
   }
  ]
 },
 "61": {
  "t": "Ichimoku Cloud Basics",
  "s": "A complex, all-in-one Japanese indicator",
  "cards": [
   {
    "t": "What is the Ichimoku Cloud?",
    "b": "<p><strong style=\"color:#CC66FF\">Ichimoku Kinko Hyo</strong> (Ichimoku Cloud for short) is a complex Japanese indicator system that shows trend, momentum and support/resistance levels at once on a single chart.</p>"
   },
   {
    "t": "The role of the 'cloud' (Kumo)",
    "b": "<p>The indicator's most striking element is the <strong style=\"color:#CC66FF\">cloud (Kumo)</strong> — a filled area between two lines that acts as a dynamic support/resistance zone. Price above the cloud suggests a bullish tendency, below it bearish.</p>"
   },
   {
    "t": "The Tenkan-sen and Kijun-sen lines",
    "b": "<p>Crossovers of the <strong style=\"color:#CC66FF\">Tenkan-sen (faster)</strong> and <strong style=\"color:#CC66FF\">Kijun-sen (slower)</strong> lines work with similar logic to a moving-average crossover, as a trading signal.</p>"
   },
   {
    "t": "Why can it seem complicated at first?",
    "b": "<p>Ichimoku shows <strong style=\"color:#CC66FF\">five different lines/areas</strong> at once, which can look cluttered to beginners — it's worth understanding each element separately before using the full system.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the main purpose of the Ichimoku Cloud?",
    "o": [
     "Solely a simple aggregate measure of daily volume",
     "Showing trend, momentum and levels with a single indicator",
     "Determining the market's official opening time precisely in advance",
     "Calculating the broker's exact monthly commission in forints"
    ],
    "e": "Ichimoku shows trend, momentum and key levels with a single, comprehensive indicator system."
   },
   {
    "q": "What does it mean if price is above the cloud?",
    "o": [
     "A clearly bearish, negative signal about market sentiment",
     "A bearish, downward-pointing signal",
     "A bullish signal",
     "Nothing, the cloud's position never carries real meaning"
    ],
    "e": "Price above the cloud generally counts as a bullish signal."
   },
   {
    "q": "What is the Tenkan-sen/Kijun-sen crossover used for?",
    "o": [
     "Calculating the broker's total daily commission",
     "Solely for precise, numerical measurement of daily volume",
     "Nothing, it's just an aesthetic, decorative element on the chart",
     "As a short-term momentum signal, like a moving-average crossover"
    ],
    "e": "The Tenkan-sen/Kijun-sen crossover gives a short-term momentum signal, like a moving-average crossover."
   },
   {
    "q": "Why can the cloud's thickness be informative too?",
    "o": [
     "It doesn't matter, thickness never carries information",
     "A thicker cloud can mark a stronger, more lasting support/resistance zone",
     "Because a thinner cloud always means a stronger, more reliable zone",
     "Because the cloud's thickness is purely an aesthetic matter"
    ],
    "e": "A thicker cloud can indicate a stronger, more lasting support/resistance zone than a thin one."
   },
   {
    "q": "Why is it more complex for beginners than other indicators?",
    "o": [
     "It has several components that must be interpreted together",
     "It isn't more complex, it's instantly easy for everyone to understand",
     "Because the law restricts private individuals' access to it",
     "Because Ichimoku can be applied only to Japanese markets"
    ],
    "e": "Ichimoku has several components (cloud, Tenkan, Kijun, Chikou) that must be interpreted together."
   }
  ]
 },
 "62": {
  "t": "Parabolic SAR",
  "s": "Dots on the chart that help you follow the trend",
  "cards": [
   {
    "t": "What is the Parabolic SAR?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Parabolic SAR (Stop and Reverse)</strong> is an indicator that places dots above or below the price, showing the trend direction and a potential trailing stop level.</p>"
   },
   {
    "t": "How does it show trend direction?",
    "b": "<p>When the dots are <strong style=\"color:#CC66FF\">BELOW the price</strong>, they indicate an uptrend; when they are <strong style=\"color:#CC66FF\">ABOVE it</strong>, a downtrend.</p>"
   },
   {
    "t": "Why is it also used as a stop-loss level?",
    "b": "<p>Many traders also use the Parabolic SAR dots as a <strong style=\"color:#CC66FF\">dynamic, moving stop-loss level</strong> — as the trend progresses, the dots move ever closer to the price, tightening the stop automatically.</p>"
   },
   {
    "t": "When is this indicator weakest?",
    "b": "<p>The Parabolic SAR often gives false signals <strong style=\"color:#CC66FF\">in a sideways, trendless market</strong>, because the dots keep switching sides — on a strong trend day, however, it can perform well.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the Parabolic SAR?",
    "o": [
     "A type of candlestick pattern closely resembling the Doji",
     "A trend-following indicator that marks the stop level with dots",
     "A mathematical calculation of average daily volume",
     "The official name of the broker's monthly maintenance fee"
    ],
    "e": "The Parabolic SAR is a trend-following indicator that marks a possible stop level with dots."
   },
   {
    "q": "Where are the dots placed in an uptrend?",
    "o": [
     "Above the price, at a steadily shrinking distance",
     "Below the price, gradually moving closer to it",
     "Always exactly in the middle of the price, in a fixed place",
     "Scattered randomly on the chart with no pattern"
    ],
    "e": "In an uptrend the dots sit below the price, gradually moving closer to it."
   },
   {
    "q": "What does it signal if the dots jump to the other side of the price?",
    "o": [
     "Always a strengthening of the trend in the same direction",
     "Official scheduled maintenance of the broker's system",
     "A possible trend reversal",
     "Nothing, it's a technical glitch in the indicator"
    ],
    "e": "The dots switching sides can signal a possible trend reversal."
   },
   {
    "q": "Why is the Parabolic SAR problematic in a sideways market?",
    "o": [
     "It can give many false signals because it was designed for trend-following",
     "Because it can only be displayed at all in a trending market",
     "It isn't, it's the most precise tool in a sideways market",
     "Because in a sideways market it shows no dots at all"
    ],
    "e": "In a sideways market it can give many false signals, since it was designed specifically for trend-following."
   },
   {
    "q": "What is it mainly useful for in practice?",
    "o": [
     "Determining the market's official opening time",
     "Calculating the broker's commission precisely in advance",
     "Solely the precise, numerical measurement of daily volume",
     "Setting a dynamic, moving trailing stop level"
    ],
    "e": "The Parabolic SAR is mainly used as a dynamic trailing stop level that moves with the trend."
   }
  ]
 },
 "63": {
  "t": "Order Blocks and Zone Trading",
  "s": "Where big players stepped in before — and might again",
  "cards": [
   {
    "t": "What is an order block?",
    "b": "<p>An <strong style=\"color:#CC66FF\">order block</strong> is a price zone on the chart where significant, concentrated institutional buying or selling may have taken place — typically identifiable at the immediate starting point of a strong move.</p>"
   },
   {
    "t": "Why are these zones watched?",
    "b": "<p>The assumption is that if big players were active in a zone before, <strong style=\"color:#CC66FF\">they may still have pending orders there</strong> that could be triggered again if price returns.</p>"
   },
   {
    "t": "An order block is a zone, not an exact line",
    "b": "<p>As with classic support/resistance, an order block should be treated <strong style=\"color:#CC66FF\">as a zone, not a single exact price</strong> — price often reacts inside the zone, not at a precise level.</p>"
   },
   {
    "t": "Why is identifying it subjective?",
    "b": "<p>Identifying an order block is <strong style=\"color:#CC66FF\">largely subjective</strong> — there's no exact mathematical formula, so traders may differ on exactly where to draw the zone's boundaries.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is an order block?",
    "o": [
     "A price zone where significant institutional activity may have occurred",
     "An indicator that can always be calculated with an exact formula",
     "A mandatory price band set by the exchange",
     "The official name of the broker's annual commission statement"
    ],
    "e": "An order block is a price zone where significant institutional buying/selling presumably took place before."
   },
   {
    "q": "Why do traders watch order block zones?",
    "o": [
     "Because the law obliges every trader to watch them",
     "Because certain, guaranteed profit always awaits there",
     "They have no reason ever to watch them at all",
     "Pending orders may still sit there and be triggered again"
    ],
    "e": "The assumption is that if big players were active there before, they may still have pending orders there."
   },
   {
    "q": "Why should an order block be treated as a zone?",
    "o": [
     "Because it's always accurate to the exact cent, nothing else",
     "Because it's purely theoretical and impossible to apply in practice",
     "Price often reacts inside the zone, not at one exact level",
     "Because the order block concept never works in real markets"
    ],
    "e": "An order block should be treated as a zone, because price often reacts inside it."
   },
   {
    "q": "Why is identifying an order block subjective?",
    "o": [
     "There's no exact formula, so traders may draw the boundaries differently",
     "Because the broker always specifies it exactly, identically for every trader",
     "Because there is only one correct method that everyone accepts",
     "It isn't subjective, an exact mathematical formula exists everywhere"
    ],
    "e": "Identifying order blocks is subjective, since there's no exact mathematical formula for it."
   },
   {
    "q": "Where is an order block most likely to form?",
    "o": [
     "At the immediate starting point of a strong price move",
     "Always in the middle of the day, in a sideways phase, without exception",
     "Only after the market's official close, never before",
     "Only at weekends, when the market is otherwise closed"
    ],
    "e": "An order block is typically identifiable at the immediate starting point of a strong move."
   }
  ]
 },
 "74": {
  "t": "Triangle Patterns",
  "s": "Symmetrical, ascending and descending triangles",
  "cards": [
   {
    "t": "Symmetrical triangle",
    "b": "<p>A <strong style=\"color:#CC66FF\">symmetrical triangle</strong> consists of price moving in an ever-narrowing range where both highs and lows converge — on its own it doesn't signal direction, only that a breakout is coming.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"86.0\" y1=\"12.0\" x2=\"86.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"78.0\" y=\"39.6\" width=\"16\" height=\"82.9\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"118.0\" y1=\"23.0\" x2=\"118.0\" y2=\"100.4\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"39.6\" width=\"16\" height=\"44.2\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"45.1\" x2=\"150.0\" y2=\"111.4\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"61.7\" width=\"16\" height=\"22.1\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"50.7\" x2=\"182.0\" y2=\"94.9\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"61.7\" width=\"16\" height=\"16.6\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"214.0\" y1=\"56.2\" x2=\"214.0\" y2=\"89.3\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"206.0\" y=\"67.2\" width=\"16\" height=\"11.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Symmetrical triangle: a range narrowing from both sides</p>"
   },
   {
    "t": "Ascending Triangle",
    "b": "<p>In an <strong style=\"color:#CC66FF\">ascending triangle</strong> the upper boundary is horizontal (a resistance level) while the lows rise gradually — typically a bullish (upward-breaking) signal.</p>"
   },
   {
    "t": "Descending Triangle",
    "b": "<p>In a <strong style=\"color:#CC66FF\">descending triangle</strong> the lower boundary is horizontal (a support level) while the highs fall gradually — typically a bearish (downward-breaking) signal.</p>"
   },
   {
    "t": "Why does volume matter at the breakout?",
    "b": "<p>As with every consolidation pattern, a triangle breakout is <strong style=\"color:#CC66FF\">more reliable when accompanied by high volume</strong> — a low-volume breakout is more likely to prove false (a fakeout).</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises a symmetrical triangle?",
    "o": [
     "A falling upper and a rising lower trendline that converge",
     "Two parallel rising trendlines",
     "A horizontal upper and a rising lower trendline",
     "A horizontal upper and a falling lower line"
    ],
    "e": "In a symmetrical triangle a falling upper and a rising lower trendline gradually converge."
   },
   {
    "q": "What characterises an ascending triangle?",
    "o": [
     "Two completely independent, unrelated trendlines",
     "Falling upper resistance with horizontal lower support",
     "Falling upper and lower lines, both sloping down",
     "Horizontal upper resistance with a rising lower support line"
    ],
    "e": "An ascending triangle has horizontal upper resistance and a rising lower support line, with a bullish bias."
   },
   {
    "q": "Why does volume typically fall while a triangle forms?",
    "o": [
     "It doesn't fall, it always rises steadily while a triangle forms",
     "Because the market is officially closed while the triangle forms",
     "Because the broker always deliberately restricts trading at such times",
     "Consolidation and the search for balance often come with falling volume"
    ],
    "e": "While a triangle forms, consolidation and the search for balance often come with falling volume."
   },
   {
    "q": "Why is it important to wait for the breakout direction in a symmetrical triangle?",
    "o": [
     "Because a symmetrical triangle always breaks upwards",
     "Because volume always clearly signals the exact breakout direction in advance",
     "Because every symmetrical triangle always breaks out upwards",
     "Unlike the other two, a symmetrical triangle carries no built-in bias"
    ],
    "e": "Unlike the ascending/descending versions, a symmetrical triangle carries no built-in directional bias."
   },
   {
    "q": "Why does volume typically rise at the moment of breakout?",
    "o": [
     "It doesn't rise, it always falls at the moment of breakout",
     "The sudden release of built-up tension draws in more participants",
     "Because the broker artificially boosts volume automatically at such times",
     "Because volume never relates to the breakout's real strength"
    ],
    "e": "The sudden release of built-up consolidation tension at the breakout often draws in more participants."
   }
  ]
 },
 "75": {
  "t": "The Harami Candlestick Pattern",
  "s": "A small candle 'pregnant' within a larger one — signalling indecision",
  "cards": [
   {
    "t": "What is the Harami pattern?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Harami</strong> (Japanese for \"pregnant\") is a two-candle pattern: a large-bodied candle is followed by a much smaller candle sitting INSIDE the previous body — signalling a sudden slowdown in momentum.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"12.0\" x2=\"134.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"23.0\" width=\"16\" height=\"99.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"39.6\" x2=\"166.0\" y2=\"67.2\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"50.7\" width=\"16\" height=\"5.5\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Bearish Harami: a big green candle, then a small candle inside its body</p>"
   },
   {
    "t": "Bullish and Bearish Harami",
    "b": "<p>If a <strong style=\"color:#CC66FF\">big red candle</strong> is followed by a small candle inside its body, it's a Bullish Harami (possible upward reversal); if a <strong style=\"color:#CC66FF\">big green candle</strong>, a Bearish Harami (possible downward reversal).</p>"
   },
   {
    "t": "Why is its logic the opposite of the Engulfing pattern?",
    "b": "<p>While the Engulfing pattern emphasises the <strong style=\"color:#CC66FF\">strength of the second candle</strong> (it swallows the first), the Harami shows the second candle's WEAKNESS (it fits inside the first) — both can signal a momentum change, but for different reasons.</p>"
   },
   {
    "t": "Why be careful with this pattern?",
    "b": "<p>The Harami is a <strong style=\"color:#CC66FF\">weaker signal</strong> than many other reversal patterns — it's worth waiting for a third, confirming candle in that direction before opening a position based on it.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Harami pattern?",
    "o": [
     "Three equal-sized candles one after another",
     "A big candle followed by an even bigger one, always",
     "A pattern made of just one long-wicked candle",
     "A large-bodied candle followed by a smaller one inside its body"
    ],
    "e": "In a Harami a large-bodied candle is followed by a much smaller candle sitting inside the previous body."
   },
   {
    "q": "What does a Bullish Harami signal?",
    "o": [
     "Always an immediate, strong, guaranteed rise",
     "A continued strong fall over the next days, for certain",
     "Nothing, this pattern never carries real meaning",
     "A possible upward reversal after a big red candle"
    ],
    "e": "A Bullish Harami is a smaller candle following a big red one, signalling a possible upward reversal."
   },
   {
    "q": "How does the Harami's logic differ from the Engulfing?",
    "o": [
     "The Harami is always a much stronger signal in every case",
     "There's never any meaningful difference between them",
     "The Harami shows the second candle's weakness, the Engulfing its strength",
     "Only the candles' colours differ between the two"
    ],
    "e": "While the Engulfing emphasises the second candle's strength, the Harami shows its weakness."
   },
   {
    "q": "Why is it worth waiting for a confirming candle after a Harami?",
    "o": [
     "The Harami is a weaker signal than many other reversal patterns",
     "Because the Harami pattern never works in any market",
     "Because confirmation always automatically guarantees profit",
     "It isn't necessary, you can always enter immediately without thinking"
    ],
    "e": "The Harami counts as a weaker signal, so it's worth waiting for a third, confirming candle."
   },
   {
    "q": "What is a Bearish Harami?",
    "o": [
     "A small-bodied candle after a big green one, with a bearish signal",
     "A technical indicator that measures volume numerically",
     "A small-bodied candle after a big red one in a downtrend",
     "The same as a Bullish Harami in every respect"
    ],
    "e": "A Bearish Harami is a smaller candle following a big green one, signalling a possible downward reversal."
   }
  ]
 },
 "76": {
  "t": "Morning Star and Evening Star",
  "s": "Three-candle reversal patterns with a 'star'",
  "cards": [
   {
    "t": "What is a Morning Star?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Morning Star</strong> is a three-candle bullish reversal pattern: a big red candle, then a small-bodied (often Doji-like) candle, then a big green candle that wins back most of the earlier loss.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"22.1\" x2=\"118.0\" y2=\"112.9\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"27.1\" width=\"16\" height=\"75.7\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"102.8\" x2=\"150.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"112.9\" width=\"16\" height=\"5.0\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"12.0\" x2=\"182.0\" y2=\"123.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"22.1\" width=\"16\" height=\"95.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Morning Star: big red – small 'star' – big green candle</p>"
   },
   {
    "t": "What is an Evening Star?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Evening Star</strong> is its mirror image: a big green candle, a small-bodied \"star\" candle, then a big red candle — signalling a bearish reversal.</p>"
   },
   {
    "t": "Why does the small size of the middle 'star' candle matter?",
    "b": "<p>The middle candle's small size signals <strong style=\"color:#CC66FF\">indecision, momentum stalling</strong> in the direction of the previous trend — this \"pause\" precedes the reversal confirmed by the third candle.</p>"
   },
   {
    "t": "Why is it a stronger signal than a simple Doji?",
    "b": "<p>The three-candle pattern <strong style=\"color:#CC66FF\">tells a complete story</strong>: a strong move, indecision, then a strong opposite move — far more convincing than a single sign of indecision on its own.</p>"
   }
  ],
  "qs": [
   {
    "q": "What does the Morning Star pattern consist of?",
    "o": [
     "Three candles: big red, small-bodied, then big green",
     "Just two equal-sized candles of the same colour",
     "Four equal-sized candles one after another",
     "Just one long-wicked candle on the chart"
    ],
    "e": "The Morning Star has three candles: a big red, a small-bodied transitional one, then a big green."
   },
   {
    "q": "What is an Evening Star?",
    "o": [
     "A bullish reversal pattern at the end of a downtrend",
     "The market's official, pre-announced evening close every day",
     "The Morning Star's mirror image, bearish at the end of an uptrend",
     "Exactly the same as a Morning Star in every respect"
    ],
    "e": "The Evening Star mirrors the Morning Star, giving a bearish signal at the end of an uptrend."
   },
   {
    "q": "What is the middle candle's role in the pattern?",
    "o": [
     "It marks the moment of indecision and transition between the two strong candles",
     "It's always the largest-bodied candle in the whole pattern",
     "It has no role, decoration that can be completely ignored",
     "It's always exactly the same colour as the pattern's first candle"
    ],
    "e": "The small-bodied middle candle marks the moment of indecision and transition between the two strong candles."
   },
   {
    "q": "Why is the signal stronger if the third candle penetrates deep into the first?",
    "o": [
     "Because deeper penetration always means a false signal",
     "Because the third candle's colour always changes then",
     "A deeper recovery gives a stronger reversal signal",
     "It isn't stronger, the depth of penetration never matters"
    ],
    "e": "The deeper the third candle penetrates the first one's body, the stronger the reversal signal."
   },
   {
    "q": "Why does volume matter for these patterns too?",
    "o": [
     "High volume on the third candle confirms the signal",
     "It doesn't, volume never affects the signal",
     "Because a quiet third candle always confirms the star best",
     "Because volume matters only on the first candle, not the others"
    ],
    "e": "High volume on the third, confirming candle increases the signal's reliability."
   }
  ]
 },
 "77": {
  "t": "Volume Profile",
  "s": "Where the most trading happened, not just when",
  "cards": [
   {
    "t": "What is Volume Profile?",
    "b": "<p><strong style=\"color:#CC66FF\">Volume Profile</strong> is a horizontal histogram showing at which PRICE LEVELS the most trading occurred over a period — unlike the classic volume indicator, which shows volume over TIME.</p>"
   },
   {
    "t": "Point of Control (POC)",
    "b": "<p>The <strong style=\"color:#CC66FF\">Point of Control</strong> is the price level where the most volume concentrated — it often behaves like a strong magnet, and price tends to return to it.</p>"
   },
   {
    "t": "High Volume Node vs Low Volume Node",
    "b": "<p><strong style=\"color:#CC66FF\">High volume nodes (HVN)</strong> often act as strong support/resistance (many traders \"accepted\" that price), while <strong style=\"color:#CC66FF\">low volume nodes (LVN)</strong> are often crossed quickly, because few traded there.</p>"
   },
   {
    "t": "Why is this useful for identifying support/resistance?",
    "b": "<p>Volume Profile-based levels are often <strong style=\"color:#CC66FF\">more reliable</strong> than purely price-based support/resistance, because they reflect real trading activity (not just price).</p>"
   }
  ],
  "qs": [
   {
    "q": "What does Volume Profile show?",
    "o": [
     "Automatic, market-based adjustment of the stop-loss",
     "When the exchange is open for trading",
     "The price at which the session opened",
     "At which price levels the most trading occurred"
    ],
    "e": "Volume Profile is a histogram showing at which price levels the most trading volume concentrated."
   },
   {
    "q": "What is the Point of Control (POC) on a Volume Profile?",
    "o": [
     "The broker's headquarters",
     "The price level where the most volume concentrated",
     "The daily closing price",
     "The session's peak price"
    ],
    "e": "The POC is the price level where the most trading volume concentrated."
   },
   {
    "q": "What characterises High Volume Node zones?",
    "o": [
     "Areas crossed quickly",
     "They never matter",
     "Strong support/resistance, because a lot of trading happened there",
     "They always show low volume"
    ],
    "e": "High volume nodes (HVN) often act as strong support/resistance."
   },
   {
    "q": "What characterises Low Volume Node zones?",
    "o": [
     "Always strong, lasting levels",
     "Areas crossed quickly with little trading",
     "No such concept exists",
     "They always show the highest volume"
    ],
    "e": "Low volume nodes (LVN) are typically areas the price crosses quickly."
   },
   {
    "q": "Why can these levels be more reliable than purely price-based ones?",
    "o": [
     "Because Volume Profile is never wrong",
     "Because they're calculated from a mathematical formula",
     "They aren't more reliable",
     "They reflect real trading activity, not just price"
    ],
    "e": "Volume Profile levels reflect real trading activity, not just the price pattern."
   }
  ]
 },
 "78": {
  "t": "On-Balance Volume (OBV)",
  "s": "The cumulative volume indicator that tracks the flow of money",
  "cards": [
   {
    "t": "What is OBV?",
    "b": "<p><strong style=\"color:#CC66FF\">On-Balance Volume (OBV)</strong> is a cumulative indicator: on an up day it adds that day's volume to a running total, on a down day it subtracts it — trying to measure the \"flow of money\".</p>"
   },
   {
    "t": "Why does the OBV's trend matter, not its absolute value?",
    "b": "<p>The absolute OBV number is <strong style=\"color:#CC66FF\">not informative on its own</strong> — what matters is the OBV LINE'S TREND: is it rising or falling, and how does that compare with the price trend?</p>"
   },
   {
    "t": "OBV divergence",
    "b": "<p>If price <strong style=\"color:#CC66FF\">makes a new high but OBV doesn't</strong> (or vice versa), that signals divergence — suggesting the underlying volume-based \"conviction\" doesn't support the price move.</p>"
   },
   {
    "t": "Why do many use it as a confirmation tool?",
    "b": "<p>OBV is rarely a primary trading signal on its own — it serves rather <strong style=\"color:#CC66FF\">to confirm other analysis tools (trend, chart patterns)</strong>, increasing a decision's reliability.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the basic principle of OBV?",
    "o": [
     "The simple daily sum of volume, with no sign",
     "The ratio of volume to price, recalculated daily",
     "The simple difference between the day's high and low",
     "Cumulative volume, added on up days and subtracted on down days"
    ],
    "e": "OBV is a cumulative volume measure that adds daily volume on up days and subtracts it on down days."
   },
   {
    "q": "What can an OBV divergence signal?",
    "o": [
     "Reaching the official mandatory cap on daily trades",
     "Always just a meaningless coincidence on the chart",
     "The time of day when volume peaked",
     "Weakening or strengthening underlying buying/selling pressure"
    ],
    "e": "An OBV divergence can signal weakening or strengthening underlying pressure relative to price."
   },
   {
    "q": "Why is OBV useful for confirming a trend?",
    "o": [
     "It isn't, OBV never relates to a trend's real strength",
     "Because OBV can only be calculated at all after the daily close",
     "Because OBV always moves opposite to the price",
     "If OBV follows the price trend, it confirms the move is genuine"
    ],
    "e": "If OBV follows the price trend, it can confirm real, broad participation behind the move."
   },
   {
    "q": "Why is OBV a relative measure rather than an absolute value?",
    "o": [
     "It isn't relative, it's always an absolute, self-explanatory number",
     "OBV's trend and direction matter, not its exact numerical value alone",
     "Because OBV can only be expressed as a percentage, no other way",
     "Because OBV always starts from zero on every trading day"
    ],
    "e": "With OBV, the trend's direction and development matter, not the absolute number on its own."
   },
   {
    "q": "When can OBV be a particularly useful signal?",
    "o": [
     "When price is flat but OBV rises or falls significantly",
     "When the market is officially closed on that trading day",
     "When price and OBV always move at exactly the same pace",
     "When the broker is doing technical maintenance on the platform"
    ],
    "e": "If price stays flat but OBV changes significantly, it may be an early sign of an upcoming move."
   }
  ]
 }
});

// ---- Part 4: lessons 79–107 ----
Object.assign(window.LESSONS_EN, {
 "79": {
  "t": "Pivot Points",
  "s": "Levels calculated in advance that many traders watch together",
  "cards": [
   {
    "t": "What is a pivot point?",
    "b": "<p>A <strong style=\"color:#CC66FF\">pivot point</strong> is a price level calculated in advance with a mathematical formula (from the previous day's high, low and close) that is watched during the day as potential support/resistance.</p>"
   },
   {
    "t": "Support and resistance levels around the pivot",
    "b": "<p>Besides the main pivot point, <strong style=\"color:#CC66FF\">several support (S1, S2, S3) and resistance (R1, R2, R3) levels</strong> are typically calculated with the same formula — together they form the day's expected trading \"map\".</p>"
   },
   {
    "t": "Why can these be self-fulfilling prophecies?",
    "b": "<p>Because <strong style=\"color:#CC66FF\">many traders calculate pivot points with the same standard formula</strong>, many watch the same levels — which in itself can increase the levels' relevance, much like Fibonacci levels.</p>"
   },
   {
    "t": "Why isn't this a miracle cure either?",
    "b": "<p>Like every technical tool, pivot points are <strong style=\"color:#CC66FF\">only probabilistic guides</strong>, not guaranteed levels — use them combined with other analysis tools (volume, candlestick patterns).</p>"
   }
  ],
  "qs": [
   {
    "q": "What is a pivot point based on?",
    "o": [
     "The day's opening price, unmodified",
     "The weighted average of daily volume",
     "The previous day's high on its own",
     "An average of the previous period's open, high, low and close"
    ],
    "e": "A pivot point is a formula-based average of the previous period's (usually day's) open, high, low and close."
   },
   {
    "q": "What are pivot points used for in practice?",
    "o": [
     "Solely for determining the market's official opening hours",
     "As potential support/resistance levels for day trading",
     "Solely for calculating average daily volume, always",
     "Precisely forecasting daily turnover"
    ],
    "e": "Pivot points are used as potential support/resistance levels for day trading."
   },
   {
    "q": "Why are pivot points popular among institutional traders too?",
    "o": [
     "Many watch the same levels, creating real concentration",
     "Because the law obliges institutions to use pivot points exclusively",
     "They aren't, only retail traders use this tool",
     "Because pivot points guarantee daily profit in every case"
    ],
    "e": "Because many watch the same pivot levels, this can create real, tradable concentration in the market."
   },
   {
    "q": "Why are pivot points more objective than some other tools?",
    "o": [
     "Because the broker sets the pivot levels manually every day",
     "They're calculated from a fixed formula, not drawn subjectively",
     "Because pivot points always change randomly every day",
     "They aren't, they're as subjective as any other method"
    ],
    "e": "Pivot points are calculated from a fixed mathematical formula, making them more objective than subjective trendlines."
   },
   {
    "q": "What do R1 and S1 mean in the pivot system?",
    "o": [
     "Two different ways of calculating the broker's daily commission",
     "Two different aggregate measures of average daily volume",
     "The first support (Resistance) and resistance (Support) levels, swapped",
     "The first resistance (R1) and first support (S1) levels"
    ],
    "e": "R1 marks the first resistance and S1 the first support level in the pivot point system."
   }
  ]
 },
 "80": {
  "t": "Hidden Divergence",
  "s": "Divergence's lesser-known but important sibling",
  "cards": [
   {
    "t": "How does hidden divergence differ from regular divergence?",
    "b": "<p>While \"regular\" divergence signals a <strong style=\"color:#CC66FF\">reversal</strong>, <strong style=\"color:#CC66FF\">hidden divergence can signal trend CONTINUATION</strong> — many ignore this lesser-known but useful signal.</p>"
   },
   {
    "t": "Bullish hidden divergence",
    "b": "<p>In an uptrend, if price makes a <strong style=\"color:#CC66FF\">higher low</strong> but the indicator (e.g. RSI) shows a LOWER low, that's bullish hidden divergence — signalling the trend should continue.</p>"
   },
   {
    "t": "Bearish hidden divergence",
    "b": "<p>In a downtrend, if price makes a <strong style=\"color:#CC66FF\">lower high</strong> but the indicator shows a HIGHER high, that's bearish hidden divergence — signalling the downtrend should continue.</p>"
   },
   {
    "t": "Why is it useful to tell it apart from regular divergence?",
    "b": "<p>If you mix the two up, you may make <strong style=\"color:#CC66FF\">exactly the opposite decision</strong> — hidden divergence supports a with-trend position, regular divergence a counter-trend one, so misidentifying them can cause a serious mistake.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is hidden divergence?",
    "o": [
     "A divergence signalling trend continuation, not reversal",
     "The same as regular divergence in every respect",
     "The full daily change in a company's market capitalisation",
     "The mathematical relationship between daily volume and the broker's commission"
    ],
    "e": "Hidden divergence signals trend continuation, unlike regular divergence, which signals reversal."
   },
   {
    "q": "What characterises bullish hidden divergence?",
    "o": [
     "It always signals an immediate, sharp drop within the next minute",
     "Nothing, this phenomenon never occurs in real markets",
     "Price makes a lower low while the indicator makes a higher one",
     "Price makes a higher low while the indicator makes a lower one"
    ],
    "e": "In bullish hidden divergence price makes a higher low while the indicator makes a lower one."
   },
   {
    "q": "Why is this useful for trend-following strategies?",
    "o": [
     "It can confirm the trend continues after a pullback",
     "Because it always signals an immediate, complete trend reversal",
     "Because it completely removes the need for a stop-loss",
     "It isn't, it always gives the trader a misleading signal"
    ],
    "e": "Hidden divergence can confirm that the main trend continues after a pullback."
   },
   {
    "q": "How does it differ from regular divergence?",
    "o": [
     "No meaningful difference, they're exactly the same phenomenon",
     "Regular divergence never occurs in real markets",
     "Hidden divergence is always a much stronger signal",
     "Regular signals reversal, hidden signals continuation"
    ],
    "e": "Regular divergence signals a trend reversal, hidden divergence a trend continuation."
   },
   {
    "q": "When should you look for bullish hidden divergence?",
    "o": [
     "On a pullback within an uptrend",
     "Only before the market's official open, in pre-market only",
     "At the end of a downtrend, waiting for a reversal",
     "Never, it's theoretical and can't be applied in practice"
    ],
    "e": "Look for bullish hidden divergence on a pullback in an uptrend, to confirm continuation."
   }
  ]
 },
 "89": {
  "t": "Rounding Top and Rounding Bottom",
  "s": "The pattern of a slow, gradual reversal",
  "cards": [
   {
    "t": "What is a Rounding Top?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Rounding Top</strong> is a slow, gradual reversal pattern at the end of an uptrend — the price doesn't turn suddenly but draws a long, curved top before starting to decline.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"38.0\" y1=\"76.1\" x2=\"38.0\" y2=\"124.9\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"30.0\" y=\"82.2\" width=\"16\" height=\"39.7\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"70.0\" y1=\"45.6\" x2=\"70.0\" y2=\"85.3\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"62.0\" y=\"51.7\" width=\"16\" height=\"30.5\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"102.0\" y1=\"21.2\" x2=\"102.0\" y2=\"54.7\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"94.0\" y=\"27.3\" width=\"16\" height=\"24.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"134.0\" y1=\"12.0\" x2=\"134.0\" y2=\"30.3\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"18.1\" width=\"16\" height=\"9.2\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"15.1\" x2=\"166.0\" y2=\"36.4\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"18.1\" width=\"16\" height=\"12.2\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"198.0\" y1=\"36.4\" x2=\"198.0\" y2=\"60.8\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"190.0\" y=\"30.3\" width=\"16\" height=\"24.4\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"230.0\" y1=\"60.8\" x2=\"230.0\" y2=\"91.4\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"222.0\" y=\"54.7\" width=\"16\" height=\"30.5\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"262.0\" y1=\"97.5\" x2=\"262.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"254.0\" y=\"85.3\" width=\"16\" height=\"36.6\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Rounding Top: a slow, curved top, then a gradual decline</p>"
   },
   {
    "t": "What is a Rounding Bottom?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Rounding Bottom</strong> is its mirror image: a slow, curved low at the end of a downtrend before the rise begins — similar to the cup of a Cup and Handle, but without a \"handle\".</p>"
   },
   {
    "t": "Why is this pattern harder to recognise in time?",
    "b": "<p>A Rounding Top/Bottom <strong style=\"color:#CC66FF\">forms extremely slowly</strong>, often over weeks or months — so it's much harder to identify in real time than a sharper, faster pattern.</p>"
   },
   {
    "t": "What does the slow, gradual character signal?",
    "b": "<p>The gradual shape suggests <strong style=\"color:#CC66FF\">market sentiment is changing slowly and organically</strong>, not because of a sudden shock — this can sometimes signal a more reliable, lasting trend change than a sharp, sudden turn.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Rounding Bottom pattern?",
    "o": [
     "A sudden, sharp V-shaped turn",
     "A sharp, sudden V-shaped reversal within a single candle",
     "A sudden V-shaped turn upwards",
     "A slow, gradual, U-shaped transition from decline to rise"
    ],
    "e": "A Rounding Bottom shows a slow, gradual, U-shaped transition from decline to rise."
   },
   {
    "q": "What does a Rounding Top signal?",
    "o": [
     "A sudden rise",
     "A slow, gradual transition from rising to falling",
     "A fast rise after a peak",
     "An abrupt reversal straight back up"
    ],
    "e": "A Rounding Top shows a slow, gradual transition from rising to falling."
   },
   {
    "q": "Why is this pattern harder to recognise in time?",
    "o": [
     "The slow, gradual transition means the turn isn't a sharp, clear point",
     "Because this pattern never occurs in real market conditions",
     "It isn't harder, it's always instantly and clearly recognisable",
     "Because volume always clearly signals the exact turning point in advance"
    ],
    "e": "The slow, gradual transition makes it hard to pin down exactly when the real reversal happens."
   },
   {
    "q": "Over what timeframe does this pattern typically appear?",
    "o": [
     "Only within a single trading day, never longer",
     "Only within minutes, always on an extremely short timeframe",
     "Only at weekends, when markets are otherwise closed everywhere",
     "On longer timeframes; it can form over weeks or months"
    ],
    "e": "Rounding Tops/Bottoms typically form on longer timeframes, even over weeks or months."
   },
   {
    "q": "Why does patience matter with this pattern?",
    "o": [
     "It doesn't, you must always decide immediately and quickly",
     "Because it forms slowly, a hasty entry can prove premature",
     "Because patience never affects the quality of trading decisions",
     "Because the pattern always forms completely within a single day"
    ],
    "e": "Because the pattern forms slowly, a hasty entry can easily prove premature before the reversal is confirmed."
   }
  ]
 },
 "90": {
  "t": "The Keltner Channel",
  "s": "The ATR-based sibling of Bollinger Bands",
  "cards": [
   {
    "t": "What is the Keltner Channel?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Keltner Channel</strong> consists of a middle moving average and two bands calculated from ATR (volatility) — a similar concept to Bollinger Bands, but on a different mathematical basis.</p>"
   },
   {
    "t": "How does it differ from Bollinger Bands?",
    "b": "<p>While Bollinger Bands use <strong style=\"color:#CC66FF\">statistical standard deviation</strong> to calculate the bands, the Keltner Channel uses <strong style=\"color:#CC66FF\">ATR</strong> — usually giving smoother, less \"jumpy\" bands.</p>"
   },
   {
    "t": "A squeeze strategy combining the two indicators",
    "b": "<p>Many traders <strong style=\"color:#CC66FF\">use Bollinger Bands and the Keltner Channel together</strong> — when the Bollinger Bands narrow to INSIDE the Keltner Channel, that signals a \"squeeze\", often a precursor to a big move.</p>"
   },
   {
    "t": "Why is this combination useful in day trading?",
    "b": "<p>Identifying a squeeze helps you <strong style=\"color:#CC66FF\">prepare for rising volatility</strong> before it actually arrives — giving a timing advantage in breakout-based strategies.</p>"
   }
  ],
  "qs": [
   {
    "q": "What does the Keltner Channel consist of?",
    "o": [
     "Two Fibonacci levels and a midline",
     "A midline (EMA) and ATR-based upper/lower bands",
     "Two deviation-based bands around a simple moving average",
     "Two moving averages and the histogram between them"
    ],
    "e": "The Keltner Channel consists of an EMA midline and upper/lower bands calculated from ATR."
   },
   {
    "q": "How does it differ from Bollinger Bands?",
    "o": [
     "The Keltner Channel can never be applied in real market conditions",
     "Bollinger is always much more accurate than Keltner in every case",
     "Keltner uses ATR, Bollinger uses standard deviation for band width",
     "No meaningful difference, they're always exactly the same indicator"
    ],
    "e": "The Keltner Channel uses ATR (volatility), Bollinger Bands use standard deviation to set band width."
   },
   {
    "q": "Why is the Keltner Channel typically smoother than Bollinger?",
    "o": [
     "The ATR-based calculation is less sensitive to sudden spikes",
     "It isn't, it's always much choppier than Bollinger",
     "Because the Keltner Channel never reacts to any price movement",
     "Because Bollinger Bands always stay fixed and unchanged"
    ],
    "e": "The ATR-based calculation is less sensitive to sudden price spikes, so the Keltner Channel can be smoother."
   },
   {
    "q": "What can it signal if price keeps riding along the upper band?",
    "o": [
     "Nothing, it's always a meaningless coincidence on the chart",
     "An upcoming downward trend reversal",
     "A strong, sustained uptrend and momentum",
     "A sideways, directionless market"
    ],
    "e": "If price keeps riding the upper band, it can signal a strong, sustained uptrend and momentum."
   },
   {
    "q": "When can the Keltner Channel help identify a squeeze?",
    "o": [
     "When price breaks above the Keltner Channel",
     "When the Bollinger Bands narrow to inside the Keltner Channel",
     "Never, that's solely a function of Bollinger Bands",
     "When the Keltner Channel widens beyond the Bollinger Bands"
    ],
    "e": "When Bollinger Bands narrow inside the Keltner Channel, it's a well-known squeeze signal that can precede a breakout."
   }
  ]
 },
 "91": {
  "t": "Trendline Trading in Practice",
  "s": "How to use a trendline as an actual entry point",
  "cards": [
   {
    "t": "The trendline as dynamic support/resistance",
    "b": "<p>A well-drawn <strong style=\"color:#CC66FF\">trendline can itself act as dynamic support/resistance</strong> — price often bounces off it, much like a horizontal level.</p>"
   },
   {
    "t": "Entering on a bounce from the trendline",
    "b": "<p>Many traders enter at the moment of a <strong style=\"color:#CC66FF\">pullback to the trendline and the bounce from it</strong>, expecting the trend to continue — this can give a better risk/reward than entering mid-trend.</p>"
   },
   {
    "t": "Why do multiple touch points matter?",
    "b": "<p>The <strong style=\"color:#CC66FF\">more times price has touched and bounced off</strong> the same trendline without breaking it, the more relevant and \"sharper\" that line can be considered.</p>"
   },
   {
    "t": "A trendline break as an exit signal",
    "b": "<p>If a trendline that <strong style=\"color:#CC66FF\">held consistently</strong> before is suddenly broken convincingly (with a close), it often signals it's time to close the position or at least review the risk.</p>"
   }
  ],
  "qs": [
   {
    "q": "How can a trendline be used for a trade entry?",
    "o": [
     "A bounce off the trendline, entering in the trend's direction",
     "It can't, a trendline is only suitable for after-the-fact analysis",
     "Entering immediately when the trendline's colour changes",
     "Entering only before the trendline breaks, in every case"
    ],
    "e": "Many traders use a bounce off the trendline as an entry signal, in the trend's direction."
   },
   {
    "q": "Why does confirmation matter on a bounce off a trendline?",
    "o": [
     "Because a trendline never gives a useful, real trading signal",
     "It doesn't, the bounce alone is always a sufficient signal",
     "A mere touch doesn't yet guarantee a real bounce",
     "Because the touch itself guarantees the bounce"
    ],
    "e": "A mere touch doesn't guarantee a real bounce, so it's worth waiting for confirmation."
   },
   {
    "q": "Where should the stop-loss go in trendline trading?",
    "o": [
     "Slightly beyond the trendline, leaving room for normal fluctuation",
     "At the daily open, regardless of the trendline's position",
     "Exactly on the trendline, without a single pixel of leeway",
     "No stop-loss is needed when trading off a trendline"
    ],
    "e": "Place the stop slightly beyond the trendline, leaving room for normal market fluctuation."
   },
   {
    "q": "Why shouldn't you blindly trust a single trendline?",
    "o": [
     "You can, a single trendline is always sufficient proof",
     "Because trendlines can never break in any market conditions",
     "Because a trendline is always an objective, mathematically exact line",
     "A trendline is subjective, and a break can mark the trend's end"
    ],
    "e": "A trendline is drawn subjectively, and breaking it can signal the trend weakening or ending."
   },
   {
    "q": "Why look for a trendline supported by several touch points?",
    "o": [
     "Because only the latest touch counts, the rest are irrelevant",
     "Because a trendline's accuracy depends only on the chart's colour",
     "More touches strengthen the line's real relevance and reliability",
     "No need, a single touch is always enough"
    ],
    "e": "A trendline touched and supported at several points counts as a stronger, more reliable level."
   }
  ]
 },
 "92": {
  "t": "The Marubozu Candlestick Pattern",
  "s": "The 'bald' candle that leaves no doubt about the session's mood",
  "cards": [
   {
    "t": "What is a Marubozu candle?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Marubozu</strong> (Japanese for \"bald\") is a candle WITHOUT wicks or with minimal wicks — the open is the period's low and the close the period's high (in the bullish case), or vice versa.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"12.0\" width=\"16\" height=\"116.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Bullish Marubozu: no wicks, the open is the low and the close the high</p>"
   },
   {
    "t": "Why does it signal such a strong, clear mood?",
    "b": "<p>The absence of wicks means <strong style=\"color:#CC66FF\">buyers (in the bullish case) controlled the price for the whole period</strong> — there was no serious resistance or pullback, showing the direction's strength.</p>"
   },
   {
    "t": "Bullish vs Bearish Marubozu",
    "b": "<p>A <strong style=\"color:#CC66FF\">bullish Marubozu</strong> (green, no wicks) signals strong buyer control; a <strong style=\"color:#CC66FF\">bearish Marubozu</strong> (red, no wicks) signals strong seller control.</p>"
   },
   {
    "t": "When is this signal most reliable?",
    "b": "<p>A Marubozu is the strongest signal <strong style=\"color:#CC66FF\">with high volume at an important level</strong> (a breakout, the start of a trend) — on its own, in the middle of a sideways phase, it is less significant.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises a Marubozu candle?",
    "o": [
     "Just one long straight line with no body and no wick at all",
     "A small-bodied candle with long wicks on both sides",
     "A large-bodied candle with practically no wicks",
     "A small-bodied candle with two long wicks"
    ],
    "e": "A Marubozu is a large-bodied candle with practically no wicks, opening and closing at the extremes."
   },
   {
    "q": "What does a Bullish Marubozu signal?",
    "o": [
     "Indecision and balanced forces",
     "Strong seller dominance",
     "Indecision and a balanced struggle between market participants",
     "Strong, one-sided buyer control throughout the whole period"
    ],
    "e": "A Bullish Marubozu signals strong, one-sided buyer control, since buyers dominated the whole period with no wicks."
   },
   {
    "q": "Why does a Marubozu have no wicks?",
    "o": [
     "Because the broker manually deletes wicks when displaying the chart",
     "The open and close coincide with the period's extremes",
     "Because the Marubozu is only theoretical and never really occurs",
     "By chance, there's no logical reason behind it in the market"
    ],
    "e": "In a Marubozu the open and close coincide with the period's high and low, so it has no wicks."
   },
   {
    "q": "Why is the appearance of a Marubozu a strong signal?",
    "o": [
     "Because long wicks signal indecision",
     "Because a Marubozu always signals the end of the trend",
     "Because wicks always signal a reversal",
     "One-sided, wickless dominance shows clear market strength"
    ],
    "e": "A Marubozu's one-sided, wickless dominance shows clear, strong market conviction in that direction."
   },
   {
    "q": "Why does context matter when interpreting a Marubozu too?",
    "o": [
     "At a trend's start or in a sideways market the pattern can mean different things",
     "Because context never affects the meaning of any candlestick pattern",
     "Because a Marubozu only ever appears on daily charts",
     "It doesn't, a Marubozu always means the same, regardless of anything"
    ],
    "e": "At the start of a trend (continuation) or in a sideways market (breakout) a Marubozu can mean different things."
   }
  ]
 },
 "98": {
  "t": "The Inside Bar Pattern",
  "s": "A candle that fits entirely inside the previous one",
  "cards": [
   {
    "t": "What is an Inside Bar?",
    "b": "<p>An <strong style=\"color:#CC66FF\">Inside Bar</strong> is a candle whose high and low both lie INSIDE the PREVIOUS candle's range — visually it seems to \"nestle\" into the previous one.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"12.0\" x2=\"134.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"49.4\" width=\"16\" height=\"74.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"38.2\" x2=\"166.0\" y2=\"98.1\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"68.1\" width=\"16\" height=\"18.7\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Inside Bar: the second candle sits completely within the first one's range</p>"
   },
   {
    "t": "What does an Inside Bar signal?",
    "b": "<p>An Inside Bar signals <strong style=\"color:#CC66FF\">consolidation and indecision</strong> — the market is \"resting\" before deciding which way to go. It often appears after a strong move, as a short pause.</p>"
   },
   {
    "t": "How is it used as a breakout strategy?",
    "b": "<p>Many traders <strong style=\"color:#CC66FF\">enter on a break of the Inside Bar's range</strong> — if price breaks above the Inside Bar's high, that's bullish; below its low, bearish.</p>"
   },
   {
    "t": "Why does context matter here too?",
    "b": "<p>An Inside Bar is most reliably read <strong style=\"color:#CC66FF\">in the middle of a strong trend, as a continuation signal</strong> — in the middle of a sideways market, without context, it is far less informative.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Inside Bar pattern?",
    "o": [
     "A candle that completely engulfs the previous candle's range",
     "A candle whose entire range lies within the previous candle",
     "A candle lying completely outside the previous candle's range",
     "A candle larger than the previous one in both directions"
    ],
    "e": "An Inside Bar is a candle whose whole price range (high and low) lies within the previous candle."
   },
   {
    "q": "What does the appearance of an Inside Bar typically signal?",
    "o": [
     "A strong one-way trend and high volatility",
     "Consolidation and indecision, often as a continuation signal",
     "An immediate, sharp trend reversal",
     "A strong, accelerating trend and breakout"
    ],
    "e": "An Inside Bar signals consolidation and temporary indecision, often as a continuation signal for the main trend."
   },
   {
    "q": "How do many use the Inside Bar as an entry signal?",
    "o": [
     "They enter only after the market's official close, never earlier",
     "They never enter on an Inside Bar because it's always a false signal",
     "They enter on a break of the Inside Bar's extreme, in the breakout direction",
     "They always enter exactly in the middle of the Inside Bar, without a breakout"
    ],
    "e": "Many enter on a break of the Inside Bar's high or low, following the breakout direction."
   },
   {
    "q": "Why is an Inside Bar a stronger signal at an important level?",
    "o": [
     "Because an Inside Bar never relates to any technical level",
     "It isn't, it's always equally significant regardless of context",
     "Context (trend, level) can confirm the consolidation's real significance",
     "Because context never affects any candlestick pattern's reliability"
    ],
    "e": "If an Inside Bar appears at an important level or within a trend, the context can confirm its significance."
   },
   {
    "q": "Why is the previous, larger candle sometimes called the 'mother bar'?",
    "o": [
     "Because this candle always has long wicks on both sides",
     "Because the next, smaller candle (the Inside Bar) sits completely within it",
     "Because this candle is always the largest on the whole chart",
     "Because this candle is always green, regardless of direction"
    ],
    "e": "It's called the 'mother bar' because the next, smaller Inside Bar sits completely within its range."
   }
  ]
 },
 "99": {
  "t": "Trading Session Overlaps",
  "s": "When two market sessions are active at once",
  "cards": [
   {
    "t": "What happens during a session overlap?",
    "b": "<p>When two main trading sessions <strong style=\"color:#CC66FF\">overlap in time</strong> (e.g. the European and US sessions), liquidity and volatility typically rise — more market participants are active at once.</p>"
   },
   {
    "t": "Why is this the most active period for many assets?",
    "b": "<p>During the overlap <strong style=\"color:#CC66FF\">institutional and retail participants from both regions</strong> trade at the same time, which strongly concentrates daily volume into this narrower window.</p>"
   },
   {
    "t": "Why do forex traders pay special attention to this?",
    "b": "<p>The <strong style=\"color:#CC66FF\">London–New York overlap</strong> is one of the forex market's most important, most active periods — many forex day traders time their active trading specifically for this window.</p>"
   },
   {
    "t": "Why isn't this period ideal for everyone?",
    "b": "<p>The increased volatility <strong style=\"color:#CC66FF\">gives a bigger chance of quick profits, but also of quick losses</strong> — beginners may want to approach this more intense period more cautiously.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is a session overlap?",
    "o": [
     "The part of the trading day when only one exchange is open",
     "When two main exchange sessions are active at the same time",
     "When a single exchange is open",
     "The official, mandatory pause in daily trading for every asset"
    ],
    "e": "A session overlap is the period when two main exchange sessions (e.g. London and New York) are active at once."
   },
   {
    "q": "Why does the London–New York overlap matter to forex traders?",
    "o": [
     "Because the market officially, compulsorily stops for every asset then",
     "Because only then can any currency pair be traded at all",
     "Daily liquidity and volume are typically highest then",
     "It doesn't, this period always stays completely calm"
    ],
    "e": "During the London–New York overlap daily liquidity and trading volume in forex are typically at their highest."
   },
   {
    "q": "Why is volatility higher during an overlap?",
    "o": [
     "It isn't, it's always exactly the same as any other period",
     "Because the law obliges markets to increase volatility during overlaps",
     "Because the spread always drops to zero during an overlap",
     "Two big markets active at once can amplify price movement"
    ],
    "e": "Two big markets being active at once can amplify price movement and daily volatility."
   },
   {
    "q": "Which session overlap is best known in the forex market?",
    "o": [
     "Only the Asian and Australian session overlap",
     "The London and New York session overlap",
     "Only the Tokyo and Hong Kong sessions overlapping each other",
     "There's no overlap in forex, sessions always follow one another"
    ],
    "e": "The most cited and most important overlap is the period between the London and New York sessions."
   },
   {
    "q": "Why is it worth knowing the sessions relevant to your asset?",
    "o": [
     "It doesn't matter, every asset behaves the same in every period",
     "Because only that tells you when the exchange officially opens",
     "Because sessions never affect any asset's behaviour",
     "It helps plan when the most active, liquid trading is expected"
    ],
    "e": "Knowing the sessions helps you plan when the most active, most liquid trading is expected for your asset."
   }
  ]
 },
 "104": {
  "t": "Golden Cross and Death Cross",
  "s": "The famous moving-average crossover you even hear about in the news",
  "cards": [
   {
    "t": "What is a Golden Cross?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Golden Cross</strong> occurs when a shorter-period moving average (e.g. 50-day) crosses ABOVE a longer-period moving average (e.g. 200-day) — a widely watched, longer-term bullish signal.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"86.0\" y1=\"96.8\" x2=\"86.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"78.0\" y=\"110.2\" width=\"16\" height=\"8.9\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"118.0\" y1=\"83.4\" x2=\"118.0\" y2=\"119.1\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"92.3\" width=\"16\" height=\"17.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"65.5\" x2=\"150.0\" y2=\"101.2\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"74.5\" width=\"16\" height=\"17.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"38.8\" x2=\"182.0\" y2=\"83.4\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"47.7\" width=\"16\" height=\"26.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"214.0\" y1=\"12.0\" x2=\"214.0\" y2=\"56.6\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"206.0\" y=\"20.9\" width=\"16\" height=\"26.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">An uptrend where a faster moving average crosses above a slower one</p>"
   },
   {
    "t": "What is a Death Cross?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Death Cross</strong> is its mirror image: the shorter moving average crosses BELOW the longer one — a widely watched bearish signal, often mentioned in the media during bigger market declines.</p>"
   },
   {
    "t": "Why is it a 'lagging' signal?",
    "b": "<p>Because both moving averages <strong style=\"color:#CC66FF\">are calculated from past prices</strong>, the Golden/Death Cross always signals the trend change LATE — by the time the crossover happens, much of the move has already played out.</p>"
   },
   {
    "t": "Why do so many still watch it if it lags so much?",
    "b": "<p>The Golden/Death Cross is a <strong style=\"color:#CC66FF\">widely known and watched</strong> signal — that alone can give it market relevance, since many institutional and retail participants react to it, which can create a self-fulfilling effect.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is a Golden Cross?",
    "o": [
     "A longer moving average crossing above a shorter one, with a bullish signal",
     "A shorter moving average crossing below the longer one, with a bearish signal",
     "When two moving averages run in parallel without crossing",
     "A longer moving average crossing below a shorter one, with a bearish signal"
    ],
    "e": "A Golden Cross occurs when a shorter moving average crosses above a longer one, as a bullish signal."
   },
   {
    "q": "What is a Death Cross?",
    "o": [
     "The Golden Cross's mirror image, a bearish signal at the moving-average crossover",
     "A shorter moving average crossing above the longer one",
     "Two moving averages running in parallel",
     "Exactly the same as a Golden Cross in every respect"
    ],
    "e": "A Death Cross mirrors the Golden Cross: the shorter moving average crosses below the longer one, a bearish signal."
   },
   {
    "q": "Which moving-average pair is most often used for this?",
    "o": [
     "Only the daily open and close, with no moving average at all",
     "Only the 5-day and 10-day moving averages",
     "The sum of daily volume and the broker's commission",
     "The 50-day and 200-day moving averages"
    ],
    "e": "The crossover of the 50-day and 200-day moving averages is most often watched as a Golden/Death Cross."
   },
   {
    "q": "Why can this be a lagging signal?",
    "o": [
     "It's built on long-period moving averages, which react slowly by design",
     "Because moving averages never relate to the trend's real direction",
     "Because the broker deliberately slows down this particular signal",
     "It isn't, it always signals the reversal instantly, in real time"
    ],
    "e": "Because it's built on long-period (50/200-day) moving averages, the signal reacts slowly to trend changes."
   },
   {
    "q": "Why is confirmation with other tools important for this signal?",
    "o": [
     "Because the Golden/Death Cross never gives useful, real information",
     "Like any other indicator, it isn't 100% reliable on its own",
     "It isn't, on its own it's always a fully sufficient, reliable signal",
     "Because confirmation never improves any signal's reliability"
    ],
    "e": "As with any technical indicator, the Golden/Death Cross isn't 100% reliable on its own and needs confirmation."
   }
  ]
 },
 "105": {
  "t": "Anchored VWAP",
  "s": "The VWAP you start yourself from an important point",
  "cards": [
   {
    "t": "What is Anchored VWAP?",
    "b": "<p>While the classic VWAP resets automatically every day, <strong style=\"color:#CC66FF\">Anchored VWAP</strong> lets YOU choose the starting point — e.g. the time of an important news release or a significant high/low.</p>"
   },
   {
    "t": "Why is it useful after an important event?",
    "b": "<p>If after major news you want to know <strong style=\"color:#CC66FF\">how \"expensive\" or \"cheap\" the price has been since</strong>, an Anchored VWAP started at the moment of the news gives a more precise reference than the daily VWAP.</p>"
   },
   {
    "t": "Anchored VWAP as a dynamic level from significant points",
    "b": "<p>Many traders start an Anchored VWAP from a <strong style=\"color:#CC66FF\">significant local high or low</strong>, getting a unique support/resistance line tied to that event.</p>"
   },
   {
    "t": "Why is it more flexible than the classic VWAP?",
    "b": "<p>The classic VWAP <strong style=\"color:#CC66FF\">rigidly resets every day</strong> — Anchored VWAP, however, can be tracked from any starting point relevant to you, allowing much more tailored analysis.</p>"
   }
  ],
  "qs": [
   {
    "q": "How does Anchored VWAP differ from the classic VWAP?",
    "o": [
     "The classic VWAP can never be applied in real market conditions",
     "It calculates from any chosen point, not from the daily open",
     "It calculates only from volume peaks",
     "Anchored VWAP is always much more accurate in every other case"
    ],
    "e": "Anchored VWAP starts calculating from any chosen point (e.g. major news or a high), not from the daily open."
   },
   {
    "q": "When is it useful to anchor from the point of a significant event?",
    "o": [
     "Because Anchored VWAP applies only to intraday events",
     "Never, the daily open is always the best starting point",
     "Because a significant event never affects the average price's relevance",
     "It shows the average price since an important event, giving context"
    ],
    "e": "Anchoring from a significant event shows the average price since then, giving context to the current price."
   },
   {
    "q": "Why is it more flexible than the classic daily VWAP?",
    "o": [
     "It can be applied from any starting point, not only the daily open",
     "Because the classic VWAP never resets and calculates continuously",
     "Because Anchored VWAP only makes sense on the weekly timeframe",
     "It isn't, it's always less useful than the classic VWAP"
    ],
    "e": "Anchored VWAP is more flexible because it can start from any point, not only the daily open."
   },
   {
    "q": "What can swing traders use Anchored VWAP for?",
    "o": [
     "Only intraday, minute-by-minute decisions, nothing else",
     "Setting leverage each day",
     "Forecasting the exact time of the day's high",
     "Tracking the average price since a significant high or low"
    ],
    "e": "Swing traders can use it to track the average price since a significant high or low, over a longer horizon."
   },
   {
    "q": "Why is applying Anchored VWAP subjective?",
    "o": [
     "Because Anchored VWAP always gives everyone the same result",
     "The choice of starting point (anchor) can differ between traders",
     "It isn't subjective, there's only ever one objective starting point",
     "Because the software always picks the anchor point at random"
    ],
    "e": "Applying Anchored VWAP is subjective because the choice of anchor point can differ between traders."
   }
  ]
 },
 "106": {
  "t": "Fibonacci Extensions",
  "s": "Setting price targets beyond the retracement",
  "cards": [
   {
    "t": "How does an extension differ from a retracement?",
    "b": "<p>While a Fibonacci <strong style=\"color:#CC66FF\">retracement</strong> marks potential support/resistance WITHIN a move, a Fibonacci <strong style=\"color:#CC66FF\">extension</strong> estimates potential price targets BEYOND the move.</p>"
   },
   {
    "t": "When are extensions used?",
    "b": "<p>Extensions are typically used <strong style=\"color:#CC66FF\">to set take-profit levels</strong> when a trend continues — where price might go next after breaking a previous high/low.</p>"
   },
   {
    "t": "The most commonly watched extension levels",
    "b": "<p>The most commonly used levels are <strong style=\"color:#CC66FF\">127.2%, 161.8% and 261.8%</strong> — mathematically derived from Fibonacci sequence ratios, like the retracement levels.</p>"
   },
   {
    "t": "Why only a guide, not a guaranteed target?",
    "b": "<p>Like every Fibonacci-based tool, extensions are a <strong style=\"color:#CC66FF\">probabilistic guide</strong> — a useful reference for setting take-profits, but you should never decide on them alone, without other confirmation.</p>"
   }
  ],
  "qs": [
   {
    "q": "How does a Fibonacci Extension differ from a retracement?",
    "o": [
     "Extensions apply only in sideways markets",
     "Retracements are always much more accurate than extensions",
     "No meaningful difference, they're practically always the same tool",
     "An extension estimates possible targets beyond the original move"
    ],
    "e": "A Fibonacci Extension estimates possible targets BEYOND the original move, while a retracement measures the correction."
   },
   {
    "q": "What are extension levels used for in practice?",
    "o": [
     "Estimating potential price targets as a trend continues",
     "Calculating daily volume",
     "Calculating the exact entry price",
     "Calculating the exact stop-loss level"
    ],
    "e": "Extension levels are used to estimate potential price targets when a trend continues beyond the original move."
   },
   {
    "q": "Which is one of the most commonly watched extension ratios?",
    "o": [
     "The 10% level, which counts as an extremely low ratio",
     "The 161.8% level",
     "The 0% level, which marks the starting point on its own",
     "The 50% level, always the most commonly used ratio"
    ],
    "e": "Many consider the 161.8% level one of the most important Fibonacci extension levels for target estimation."
   },
   {
    "q": "Why is applying extensions subjective too?",
    "o": [
     "Because extension ratios constantly change from asset to asset",
     "Because the software always draws the levels at random automatically",
     "Because extension levels are always fixed numbers",
     "The choice of anchor points can differ between traders"
    ],
    "e": "Applying extensions is subjective because the choice of anchor points (the leg's start/end) can differ between traders."
   },
   {
    "q": "Why is an extension level stronger if it coincides with other signals?",
    "o": [
     "Because extension levels never coincide with other signals",
     "Coinciding independent signals (confluence) make the level more reliable",
     "It isn't, an extension is always a sufficient signal on its own",
     "Because a coincidence is always a random, meaningless event"
    ],
    "e": "By confluence, if an extension level coincides with other technical signals, the target becomes more reliable."
   }
  ]
 },
 "107": {
  "t": "Rejection Wicks",
  "s": "When a long shadow is a strong signal in itself",
  "cards": [
   {
    "t": "What is a rejection wick?",
    "b": "<p>A <strong style=\"color:#CC66FF\">rejection wick</strong> is an unusually long wick on a candle, showing the price tried to move in one direction but was <strong style=\"color:#CC66FF\">forcefully pushed back</strong> — the body is small by comparison.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"17.5\" width=\"16\" height=\"5.5\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Long lower rejection wick: price dipped deep but bounced back strongly</p>"
   },
   {
    "t": "Why does this sometimes matter more than the candle's colour?",
    "b": "<p>A candle with a long lower wick <strong style=\"color:#CC66FF\">can even be red</strong> and still count as a bullish signal, if the wick itself shows strong buying rejection of lower prices.</p>"
   },
   {
    "t": "Where is it most important to watch rejection wicks?",
    "b": "<p>Rejection wicks are most significant <strong style=\"color:#CC66FF\">at important support/resistance levels</strong> — if price gets strongly rejected exactly at an expected level, it confirms the level's relevance.</p>"
   },
   {
    "t": "Why does volume matter for a rejection wick too?",
    "b": "<p>A rejection wick <strong style=\"color:#CC66FF\">accompanied by high volume</strong> is a far more reliable signal — it shows real market force behind the bounce, not just random fluctuation.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises a rejection wick?",
    "o": [
     "A short wick signalling strong continuation",
     "A long wick showing the market rejected a move in that direction",
     "A short wick with a big body",
     "A small-bodied candle with minimal, barely visible wicks on both sides"
    ],
    "e": "A rejection wick is a long wick showing the market rejected a move in that direction."
   },
   {
    "q": "Why does a long lower wick at support matter?",
    "o": [
     "Because wick length only affects daily volume",
     "It doesn't, wick length never affects the signal",
     "Because a long wick always signals a continued fall, guaranteed",
     "It can show buyers bought back the dip at that level"
    ],
    "e": "A long lower wick at support can show buyers forcefully bought back the dip at that level."
   },
   {
    "q": "Why is a rejection stronger with high volume?",
    "o": [
     "Because high volume always signals manipulation",
     "Because volume is a relevant factor only for trendlines",
     "It signals real, significant market force behind the rejection",
     "It isn't, volume never affects a rejection's reliability"
    ],
    "e": "A rejection accompanied by high volume signals real, significant market force behind the level."
   },
   {
    "q": "Which patterns learned earlier is this concept related to?",
    "o": [
     "Only the Doji, no other pattern",
     "The Pin Bar, Hammer and Shooting Star patterns too",
     "Only the Marubozu, no other pattern at all",
     "Only the Engulfing pattern, nothing else"
    ],
    "e": "The rejection wick concept is closely related to the Pin Bar, Hammer and Shooting Star patterns learned earlier."
   },
   {
    "q": "Why does context matter when evaluating a rejection wick?",
    "o": [
     "Because wick length always means the same thing",
     "It doesn't, every rejection wick is always an equally strong signal",
     "Because a rejection wick always means the same in every situation",
     "At an important level it's far more significant than at a random point"
    ],
    "e": "A rejection wick at an important technical level is far more significant than at a random, insignificant point."
   }
  ]
 }
});

// ---- Part 5: lessons 108–131 ----
Object.assign(window.LESSONS_EN, {
 "108": {
  "t": "Channel Trading",
  "s": "When price bounces between two parallel lines",
  "cards": [
   {
    "t": "What is a trading channel?",
    "b": "<p>A <strong style=\"color:#CC66FF\">channel</strong> consists of two parallel trendlines — an upper (resistance) and a lower (support) line — between which the price moves back and forth.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"54.0\" y1=\"64.2\" x2=\"54.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"46.0\" y=\"81.6\" width=\"16\" height=\"40.6\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"86.0\" y1=\"35.2\" x2=\"86.0\" y2=\"93.2\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"78.0\" y=\"46.8\" width=\"16\" height=\"34.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"118.0\" y1=\"70.0\" x2=\"118.0\" y2=\"104.8\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"46.8\" width=\"16\" height=\"46.4\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"46.8\" x2=\"150.0\" y2=\"110.6\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"58.4\" width=\"16\" height=\"34.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"12.0\" x2=\"182.0\" y2=\"70.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"23.6\" width=\"16\" height=\"34.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"214.0\" y1=\"46.8\" x2=\"214.0\" y2=\"81.6\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"206.0\" y=\"23.6\" width=\"16\" height=\"46.4\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"246.0\" y1=\"23.6\" x2=\"246.0\" y2=\"87.4\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"238.0\" y=\"35.2\" width=\"16\" height=\"34.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Rising channel: price bounces between parallel lines in an uptrend</p>"
   },
   {
    "t": "Rising, falling and horizontal channels",
    "b": "<p>A channel can be <strong style=\"color:#CC66FF\">rising</strong> (both lines slope up), <strong style=\"color:#CC66FF\">falling</strong> (both lines slope down) or <strong style=\"color:#CC66FF\">horizontal</strong> (a sideways market, range trading).</p>"
   },
   {
    "t": "How do traders trade inside a channel?",
    "b": "<p>Many traders <strong style=\"color:#CC66FF\">buy (long) at the lower line and sell/short at the upper line</strong> — exploiting the back-and-forth movement inside the channel for as long as it remains valid.</p>"
   },
   {
    "t": "What happens when the channel breaks?",
    "b": "<p>If price <strong style=\"color:#CC66FF\">convincingly breaks out</strong> of the channel (up or down), it can often signal the start of a new, stronger directional move — at that point the in-channel strategy no longer applies.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is a trading channel?",
    "o": [
     "A standalone chart indicator that measures volume precisely",
     "A single horizontal level the price has never reached",
     "The intersection of a rising and a falling trendline",
     "A recurring price range between two parallel trendlines"
    ],
    "e": "A trading channel marks a recurring price range between two parallel trendlines."
   },
   {
    "q": "How do many traders trade inside a channel?",
    "o": [
     "Always waiting for the breakout, never trading inside the channel",
     "They never trade inside a channel with any method",
     "Buying at the lower line, selling/shorting at the upper",
     "Entering only in the middle of the channel, never at its edges"
    ],
    "e": "Many traders buy at the channel's lower line and sell or go short at its upper line."
   },
   {
    "q": "Why can a channel breakout signal an important event?",
    "o": [
     "Because a channel breakout is purely an aesthetic, decorative event",
     "It can't, a breakout is always a random, meaningless event",
     "It marks a broken balance and a potentially significant, continuing move",
     "Because the breakout always returns to the original channel immediately"
    ],
    "e": "A channel breakout can mark a broken balance, potentially leading to a significant continuing move."
   },
   {
    "q": "Why does parallelism matter when identifying a channel?",
    "o": [
     "Because all trendlines are automatically parallel to each other",
     "Because parallelism never affects the type of pattern",
     "Non-parallel lines point rather to a wedge or triangle pattern",
     "It doesn't, any two lines can always be considered a channel"
    ],
    "e": "Parallelism matters, because non-parallel, converging lines point to a wedge or triangle rather than a channel."
   },
   {
    "q": "Why shouldn't you blindly trust a channel to continue?",
    "o": [
     "Every channel ends at some point, with a breakout or trend change",
     "Because channels never break out in any market conditions",
     "Because channel trading always counts as a risk-free strategy",
     "You can, a channel always continues forever, unchanged"
    ],
    "e": "Every channel eventually ends with a breakout or trend change, so don't blindly trust it to continue."
   }
  ]
 },
 "115": {
  "t": "Backtesting Basics",
  "s": "How to test your strategy on historical data before trying it live",
  "cards": [
   {
    "t": "What is backtesting?",
    "b": "<p><strong style=\"color:#CC66FF\">Backtesting</strong> means testing a trading strategy on PAST price data, simulating how it would have performed had you applied it then.</p>"
   },
   {
    "t": "Why is it useful before trying a strategy live?",
    "b": "<p>Backtesting helps you <strong style=\"color:#CC66FF\">gather objective data</strong> on the strategy's performance (win rate, expectancy, drawdown) before risking real money on it.</p>"
   },
   {
    "t": "The danger of \"look-ahead bias\"",
    "b": "<p>The most common backtesting mistake is <strong style=\"color:#CC66FF\">look-ahead bias</strong> — accidentally using information during the test that you couldn't have known at that moment in reality (e.g. the day's close for a decision made mid-day).</p>"
   },
   {
    "t": "Why isn't good past performance a guarantee?",
    "b": "<p>\"Past performance doesn't guarantee future results\" — a strategy that <strong style=\"color:#CC66FF\">performed well on historical data</strong> won't necessarily perform the same in future, because market conditions can change.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is backtesting?",
    "o": [
     "Calculating the broker's commission",
     "Trading the live market immediately",
     "A type of stop-loss",
     "Testing a strategy on historical data"
    ],
    "e": "Backtesting means testing a strategy on historical price data."
   },
   {
    "q": "Why is it useful before going live?",
    "o": [
     "It gives objective performance data without risk",
     "It's just a waste of time",
     "It guarantees future success",
     "It isn't useful, it's a needless step"
    ],
    "e": "Backtesting gives objective data on a strategy's performance before you risk money live."
   },
   {
    "q": "What is look-ahead bias?",
    "o": [
     "The broker's daily news",
     "Choosing too short a test period",
     "Accidentally using future information during the test",
     "Deliberately looking into the future"
    ],
    "e": "Look-ahead bias occurs when we accidentally use information we couldn't actually have known yet."
   },
   {
    "q": "Why isn't past performance a guarantee?",
    "o": [
     "Market conditions can change",
     "It's always a guarantee if the test was good",
     "Because backtesting is never accurate",
     "Because past and future are always identical"
    ],
    "e": "Market conditions change over time, so good past performance doesn't guarantee future success."
   },
   {
    "q": "Which figures from a backtest result are worth examining?",
    "o": [
     "Only the final profit",
     "Only the broker's commission",
     "Win rate, expectancy and drawdown too",
     "Only the number of trades"
    ],
    "e": "Look at win rate, expectancy and maximum drawdown too, not just final profit."
   }
  ]
 },
 "116": {
  "t": "The Opening Range Breakout (ORB) Strategy",
  "s": "The classic strategy built on the range after the open",
  "cards": [
   {
    "t": "What is the Opening Range?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Opening Range</strong> is the range between the highest and lowest price of the first defined period after the market opens (e.g. 5, 15 or 30 minutes).</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"46.8\" x2=\"118.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"81.6\" width=\"16\" height=\"23.2\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"104.8\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"35.2\" width=\"16\" height=\"46.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"58.4\" x2=\"182.0\" y2=\"116.4\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"35.2\" width=\"16\" height=\"58.0\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">The first few candles form the Opening Range</p>"
   },
   {
    "t": "How does the ORB strategy work?",
    "b": "<p>The essence of the <strong style=\"color:#CC66FF\">ORB strategy</strong>: if price breaks out above the top of the Opening Range, that's a long entry signal; below its bottom, a short signal — based on a breakout of the post-open range.</p>"
   },
   {
    "t": "Why is this approach logical?",
    "b": "<p>The Opening Range often reflects the <strong style=\"color:#CC66FF\">initial balance at the open</strong> between buyers and sellers — a convincing breakout from it can show which side won the \"battle\".</p>"
   },
   {
    "t": "Why does filtering false breakouts matter here too?",
    "b": "<p><strong style=\"color:#CC66FF\">False breakouts are common</strong> with ORB as well — many wait for a confirming candle or high volume before fully committing to the breakout direction.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the Opening Range?",
    "o": [
     "A single aggregate value of the daily average price",
     "The broker's total daily commission in forints",
     "The whole daily trading range from open to close",
     "The price range of the first defined period after the open"
    ],
    "e": "The Opening Range is the price range of the first defined period after the open (e.g. 15–30 minutes)."
   },
   {
    "q": "How does the ORB strategy work?",
    "o": [
     "It never enters anywhere, it just watches the market passively",
     "It always enters the market exactly at the moment of the open",
     "It enters on a breakout above/below the Opening Range",
     "It enters only right before the market's official close"
    ],
    "e": "The ORB strategy enters on a breakout above/below the Opening Range, in the breakout's direction."
   },
   {
    "q": "What does the Opening Range often reflect?",
    "o": [
     "Always the day's exact high and low",
     "The initial balance between buyers and sellers at the open",
     "Only the broker's own internal preference for that day",
     "Nothing, just random, meaningless market movement"
    ],
    "e": "The Opening Range often reflects the initial balance between buyers and sellers at the open."
   },
   {
    "q": "Why does filtering false breakouts matter here too?",
    "o": [
     "Because it's only relevant at weekends, never on weekdays",
     "False breakouts are common with ORB too, so confirmation is needed",
     "Because the ORB strategy never works in any market situation",
     "It doesn't, every breakout is always genuine and reliable"
    ],
    "e": "False breakouts are common with ORB too, so it's worth waiting for confirmation."
   },
   {
    "q": "What durations are typically used for the Opening Range?",
    "o": [
     "Always the whole trading day, from open to close",
     "5, 15 or 30 minutes",
     "Just 1 second, a negligibly short duration",
     "A full week, an extremely long duration"
    ],
    "e": "The Opening Range is typically defined using 5, 15 or 30-minute durations."
   }
  ]
 },
 "117": {
  "t": "Support/Resistance Confluence",
  "s": "When several signals point to the same level",
  "cards": [
   {
    "t": "What is confluence?",
    "b": "<p><strong style=\"color:#CC66FF\">Confluence</strong> occurs when SEVERAL independent technical signals (e.g. a Fibonacci level, a moving average and a previous support) point to the same or nearly the same price level.</p>"
   },
   {
    "t": "Why is a confluence level stronger than a single signal?",
    "b": "<p>If only one tool (e.g. just a trendline) marks a level, it is <strong style=\"color:#CC66FF\">less reliable</strong> than when 3–4 different analysis methods point to the same place — this confirms the level's real relevance.</p>"
   },
   {
    "t": "An example of a strong confluence zone",
    "b": "<p>If a <strong style=\"color:#CC66FF\">previous horizontal support, a 61.8% Fibonacci retracement and the 200-day moving average</strong> all sit within the same narrow price zone, that's a particularly strong, noteworthy level.</p>"
   },
   {
    "t": "Why not wait for a perfect match?",
    "b": "<p>Confluence levels rarely line up <strong style=\"color:#CC66FF\">exactly</strong> — proximity within a small tolerance band can be enough to consider the zone relevant, as you learned earlier with support/resistance zones.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is confluence?",
    "o": [
     "Several independent signals point to the same level",
     "A single technical signal appearing on its own, in isolation",
     "The broker's monthly aggregate commission statement",
     "The simple average level of daily volume"
    ],
    "e": "Confluence occurs when several independent technical signals point to the same level."
   },
   {
    "q": "Why is a confluence level stronger than a single signal?",
    "o": [
     "It isn't, both cases are equally reliable",
     "Because confluence always gives a guaranteed, risk-free level",
     "Several methods agreeing confirms the level's real relevance",
     "Because it's always just a coincidence"
    ],
    "e": "Several independent methods agreeing confirms the level's real relevance."
   },
   {
    "q": "What could be an example of a strong confluence zone?",
    "o": [
     "Just one trendline standing alone on the chart",
     "Just a single, isolated volume peak",
     "A previous support, a Fibonacci level and a moving average coinciding",
     "Just the daily open on its own, with no other signal"
    ],
    "e": "A strong zone example is a previous support, a Fibonacci level and a moving average coinciding."
   },
   {
    "q": "Why not wait for a perfect match?",
    "o": [
     "Levels rarely line up exactly; proximity can be enough",
     "Because confluence never works in real market practice",
     "Because every level always sits at exactly the same price",
     "They must always line up exactly, without exception"
    ],
    "e": "Levels rarely line up exactly; proximity within a tolerance band can be enough."
   },
   {
    "q": "Why is it worth looking for confluence zones?",
    "o": [
     "It isn't, it's always a needless, time-consuming complication",
     "It can make decisions more reliable through confirmation by several methods",
     "Because it completely replaces the need for risk management",
     "Because it always guarantees profit in every case"
    ],
    "e": "Looking for confluence zones can increase decision reliability through confirmation by several methods."
   }
  ]
 },
 "118": {
  "t": "Momentum Trading as a Style",
  "s": "When you focus on assets that are already moving",
  "cards": [
   {
    "t": "What is momentum trading?",
    "b": "<p><strong style=\"color:#CC66FF\">Momentum trading</strong> is a style that specifically targets assets ALREADY in strong, clearly directional motion — the philosophy being that \"things in motion tend to stay in motion\".</p>"
   },
   {
    "t": "How does it differ from trading at support/resistance?",
    "b": "<p>While many strategies wait for a <strong style=\"color:#CC66FF\">bounce or reversal</strong> at a level, the momentum trader specifically looks for continuing, strong moves, often paired with high relative volume.</p>"
   },
   {
    "t": "Which assets do momentum traders look for?",
    "b": "<p>They typically filter for <strong style=\"color:#CC66FF\">high-volume assets showing the day's biggest % moves</strong> using a screener — the day's most \"active\" assets.</p>"
   },
   {
    "t": "Why is this style riskier?",
    "b": "<p>Because momentum trading targets <strong style=\"color:#CC66FF\">assets that have already moved, often overbought/oversold</strong>, the risk of a sudden reversal is higher — strict risk management and quick reactions are especially important in this style.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the basic philosophy of momentum trading?",
    "o": [
     "Things in motion tend to stay in motion",
     "You can only trade a sideways market with this style",
     "Things in motion always tend to reverse immediately",
     "You should never trade an asset that's already moving"
    ],
    "e": "Momentum trading's philosophy is that an asset already in strong motion tends to keep moving."
   },
   {
    "q": "How does momentum trading differ from trading at support/resistance?",
    "o": [
     "Momentum trading targets continuing moves, not bounces",
     "Momentum trading can only ever be applied in forex",
     "Momentum trading is always lower-risk than other styles",
     "There's no difference, they're practically the same approach"
    ],
    "e": "While many strategies wait for a bounce at a level, the momentum trader looks for continuing, strong moves."
   },
   {
    "q": "Which assets do momentum traders typically look for?",
    "o": [
     "Only the least-moving, most stable assets in the market",
     "Only the lowest-priced assets, no others at all",
     "Only the oldest, best-known assets, never others",
     "High-volume assets showing the day's biggest % moves"
    ],
    "e": "Momentum traders typically screen for high-volume assets showing the day's biggest % moves."
   },
   {
    "q": "Why is the momentum trading style riskier?",
    "o": [
     "Because it always requires long-term holding, which is inherently riskier",
     "Because it's only a theoretical style, never actually used in practice",
     "It targets already-moved, often overbought assets, with higher reversal risk",
     "It isn't, it's always safer than other styles in every case"
    ],
    "e": "Momentum trading is riskier because it targets already-moved, often overbought assets with a higher chance of sudden reversal."
   },
   {
    "q": "What is especially important in the momentum trading style?",
    "o": [
     "Strict risk management and quick reactions",
     "Ignoring risk management entirely on every trade",
     "Slow, deliberate decision-making at every single step",
     "Long-term holding, sticking with it for weeks or months"
    ],
    "e": "Because of momentum trading's higher risk, strict risk management and quick reactions are especially important."
   }
  ]
 },
 "119": {
  "t": "Time-Based Exit Strategy",
  "s": "When the clock, not the price, decides the exit",
  "cards": [
   {
    "t": "What is a time-based exit?",
    "b": "<p>A <strong style=\"color:#CC66FF\">time-based exit strategy</strong> means closing a position not (only) when a price level is hit, but after a predefined TIME period has passed, regardless of the current result.</p>"
   },
   {
    "t": "When is this approach useful?",
    "b": "<p>If a setup <strong style=\"color:#CC66FF\">doesn't \"play out\" as expected within a given time</strong> (e.g. doesn't move the expected way within 30 minutes), that alone can signal the setup has become invalid, even if the stop-loss hasn't triggered yet.</p>"
   },
   {
    "t": "Combining with other exit methods",
    "b": "<p>Many traders use the time-based exit <strong style=\"color:#CC66FF\">as a supplementary rule</strong> alongside stop-loss/take-profit — \"if nothing significant has happened by this time, I close the position\".</p>"
   },
   {
    "t": "Why does it help maintain discipline?",
    "b": "<p>A time-based rule protects you from <strong style=\"color:#CC66FF\">holding a \"dead\" position longer out of hope</strong> — if something doesn't happen in time, time itself can be an objective, emotion-free exit signal.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is a time-based exit strategy?",
    "o": [
     "Closing a position after a predefined time period has passed",
     "Closing positions only at weekends, never on other days",
     "Never closing a position, holding it indefinitely at any cost",
     "Closing only on a price level, with no other consideration ever"
    ],
    "e": "A time-based exit means closing a position after a predefined time period, regardless of the result."
   },
   {
    "q": "When is a time-based exit useful?",
    "o": [
     "Never, it's a completely needless rule with no practical benefit",
     "If the setup doesn't 'play out' as expected within a given time",
     "It applies only to stocks, never to other asset classes",
     "Only when the position is already in profit, never otherwise"
    ],
    "e": "If a setup doesn't move the expected way within a given time, that can signal it has become invalid."
   },
   {
    "q": "How do many combine the time-based exit with other methods?",
    "o": [
     "They never combine it with anything, always using it on its own",
     "As a supplementary rule alongside stop-loss/take-profit",
     "Only on its own, without other rules, never combined with another tool",
     "Only by replacing it with the daily limit, excluding other methods entirely"
    ],
    "e": "Many traders use the time-based exit as a supplementary rule alongside stop-loss/take-profit."
   },
   {
    "q": "Why does a time-based rule help maintain discipline?",
    "o": [
     "It always guarantees immediate profit in every single case",
     "It stops you holding a 'dead' position longer out of hope",
     "It reduces the required analysis to zero, making it entirely needless",
     "It doesn't, it just needlessly complicates decision-making"
    ],
    "e": "An objective, emotion-free timeframe stops you holding an underperforming position longer out of hope."
   },
   {
    "q": "What is the main advantage of a time-based exit over a purely price-based one?",
    "o": [
     "It always brings faster profit in every case, guaranteed",
     "It gives an objective timeframe when price doesn't move meaningfully either way",
     "It has no advantage, it's always worse than every other method",
     "It completely replaces the need for a stop-loss"
    ],
    "e": "A time-based exit gives an objective timeframe for situations where price doesn't move meaningfully either way."
   }
  ]
 },
 "120": {
  "t": "Identifying News Candles on the Chart",
  "s": "How to recognise afterwards when news hit the price",
  "cards": [
   {
    "t": "What does a news candle look like?",
    "b": "<p>A <strong style=\"color:#CC66FF\">candle created by news</strong> is often unusually large-bodied and/or high-volume compared with the surrounding candles — showing a sudden, outsized move with no warning.</p>"
   },
   {
    "t": "Why is it important to identify these afterwards?",
    "b": "<p>If you're analysing a chart pattern or indicator and <strong style=\"color:#CC66FF\">a news candle \"spoils\" the pattern</strong>, it's useful to know this was the effect of an external event, not the result of normal market dynamics.</p>"
   },
   {
    "t": "Why is it harder to build a strategy on these?",
    "b": "<p>News candles are <strong style=\"color:#CC66FF\">unpredictable by definition</strong> — technical analysis can't forecast when and in which direction unexpected news will hit, so these moves belong in a separate category.</p>"
   },
   {
    "t": "How can you use this knowledge retrospectively?",
    "b": "<p>In your trading journal it's worth <strong style=\"color:#CC66FF\">marking when a trade was affected by news</strong> — this helps objectively separate the performance of \"normal\" market setups from those disrupted by external, unforeseeable events.</p>"
   }
  ],
  "qs": [
   {
    "q": "What does a news candle look like visually?",
    "o": [
     "It's always Doji-shaped, no other form ever occurs",
     "It never differs from normal candles in any way",
     "Unusually large-bodied and/or high-volume versus surrounding candles",
     "It always has a small body and low volume in every case"
    ],
    "e": "A news-driven candle is often unusually large-bodied and/or high-volume compared with surrounding candles."
   },
   {
    "q": "Why is it important to identify news candles afterwards?",
    "o": [
     "Because they always appear at the same time for every asset",
     "It doesn't matter, it's always a completely needless analysis",
     "It helps you understand an external event may have 'spoiled' a pattern",
     "Because news candles never affect the chart in any way"
    ],
    "e": "It helps you understand that a chart pattern may have been affected by an external event, not normal dynamics."
   },
   {
    "q": "Why is it hard to build a strategy on news candles?",
    "o": [
     "Because news never affects the price in any case",
     "News is unpredictable by definition and can't be forecast",
     "Because they always move price in the same direction, without exception",
     "It isn't hard, they're easy to predict every single time"
    ],
    "e": "News candles are unpredictable, since technical analysis can't forecast when and where unexpected news will hit."
   },
   {
    "q": "What should you do in your trading journal with trades affected by news?",
    "o": [
     "Ignore them and don't record them under any circumstances",
     "Base your future strategy solely on them instead of everything else",
     "Always delete them from the journal immediately, every time",
     "Mark them so the performance of 'normal' setups can be separated"
    ],
    "e": "Mark news-affected trades in the journal so they can be objectively separated from normal setups."
   },
   {
    "q": "Why can news-driven moves be categorised separately?",
    "o": [
     "They're caused by external, unforeseeable events, not the market's internal dynamics",
     "Because they always cause moves of exactly the same size, without exception",
     "Because they occur only in forex, never in other asset classes",
     "There's no point categorising them separately, they're always the same"
    ],
    "e": "News-driven moves are caused by external, unforeseeable events, unlike technical patterns that arise from internal market dynamics."
   }
  ]
 },
 "127": {
  "t": "ADX — Measuring Trend Strength",
  "s": "It measures strength, not direction",
  "cards": [
   {
    "t": "What is ADX?",
    "b": "<p><strong style=\"color:#CC66FF\">ADX (Average Directional Index)</strong> is a 0–100 indicator measuring HOW STRONG the current trend is — regardless of whether it's up or down.</p>"
   },
   {
    "t": "Why doesn't ADX show direction?",
    "b": "<p>ADX measures <strong style=\"color:#CC66FF\">strength</strong> only — a high ADX can just as well mean a strong rise as a strong fall. To determine direction you need separate tools (the DI+ and DI- lines, or simply the price trend).</p>"
   },
   {
    "t": "How do we interpret ADX levels?",
    "b": "<p>Traditionally ADX values <strong style=\"color:#CC66FF\">below 25 indicate a weak/no trend</strong> (sideways market), above 25 a strengthening trend, and above 50 a very strong trend.</p>"
   },
   {
    "t": "Why is this useful for choosing a strategy?",
    "b": "<p>With a low ADX (sideways market) <strong style=\"color:#CC66FF\">range-trading strategies</strong> may work better; with a high ADX (strong trend) <strong style=\"color:#CC66FF\">trend-following strategies</strong> can be more effective.</p>"
   }
  ],
  "qs": [
   {
    "q": "What does ADX measure?",
    "o": [
     "Trend strength, regardless of direction",
     "The broker's total daily commission",
     "The exact level of total daily trading volume",
     "It always determines the trend's precise direction"
    ],
    "e": "ADX measures trend strength, regardless of whether the trend is up or down."
   },
   {
    "q": "Why doesn't it show direction on its own?",
    "o": [
     "It measures strength; a high value can mean a rise or a fall",
     "Because it can only be applied in forex, nowhere else",
     "It always shows only rises, never falls",
     "Because ADX never changes, it's always a fixed value"
    ],
    "e": "ADX measures only strength; a high value can mean either a rise or a fall."
   },
   {
    "q": "What does an ADX value below 25 signal?",
    "o": [
     "A very strong, clear trend in the market right now",
     "A guaranteed, immediate reversal in the next minute",
     "Nothing, it has no real, practical meaning",
     "A weak trend or a sideways market"
    ],
    "e": "ADX below 25 traditionally signals a weak trend or a sideways market."
   },
   {
    "q": "Which strategy suits a high ADX?",
    "o": [
     "Maximising full leverage at any cost",
     "A trend-following strategy",
     "There's never a relevant strategy in such a situation",
     "A range-trading, sideways-market strategy"
    ],
    "e": "With a high ADX (strong trend), trend-following strategies can be more effective."
   },
   {
    "q": "Which strategy suits a low ADX?",
    "o": [
     "Deploying maximum leverage immediately, always",
     "No relevant strategy, it's never worth trading then",
     "A range-trading strategy",
     "A trend-following, long-term positional strategy"
    ],
    "e": "With a low ADX (sideways market), range-trading strategies may work better."
   }
  ]
 },
 "128": {
  "t": "Heikin Ashi Candles",
  "s": "A smooth, averaged alternative to regular candles",
  "cards": [
   {
    "t": "What is Heikin Ashi?",
    "b": "<p><strong style=\"color:#CC66FF\">Heikin Ashi</strong> (Japanese for \"average bar\") is an alternative candle calculation method that averages prices with neighbouring candles, showing a much smoother, easier-to-read trend.</p>"
   },
   {
    "t": "How does its calculation differ from regular candles?",
    "b": "<p>Heikin Ashi candles <strong style=\"color:#CC66FF\">don't show the real open/close prices</strong> but a mathematically smoothed version — so they can't be used for precise price-based orders, only for trend visualisation.</p>"
   },
   {
    "t": "Why is it easier to identify trends on it?",
    "b": "<p>On a Heikin Ashi chart <strong style=\"color:#CC66FF\">strong trends appear as long runs of same-coloured candles</strong>, with no or minimal wicks — showing trend direction far more clearly than \"noisy\" regular candles.</p>"
   },
   {
    "t": "Why is relying only on Heikin Ashi risky?",
    "b": "<p>Because Heikin Ashi <strong style=\"color:#CC66FF\">doesn't show real prices</strong>, to set precise entry/exit levels (e.g. a stop-loss) you need to switch back to regular candles or other real price data.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is Heikin Ashi?",
    "o": [
     "An exact copy of regular candles",
     "One of the broker's paid subscription packages",
     "An alternative, smoothed candle calculation method",
     "The name for the weighted average of daily volume"
    ],
    "e": "Heikin Ashi is an alternative, smoothed candle calculation that makes trends easier to read."
   },
   {
    "q": "How does its calculation differ?",
    "o": [
     "It's exactly the same",
     "It shows only volume",
     "It shows a smoothed version instead of the real open/close",
     "It can only be calculated on weekly charts"
    ],
    "e": "Heikin Ashi shows a mathematically smoothed version rather than real prices."
   },
   {
    "q": "Why is it easier to identify trends on it?",
    "o": [
     "Strong trends appear as long runs of same-coloured candles",
     "Because it always shows the exact price",
     "It isn't easier, it's just as hard",
     "Because it consists of a single candle"
    ],
    "e": "On a Heikin Ashi chart strong trends appear more clearly, as long runs of same-coloured candles."
   },
   {
    "q": "Why is relying on it alone risky?",
    "o": [
     "Because it only works for crypto",
     "It doesn't show real prices, so you must switch back for exact levels",
     "It isn't risky, it's always enough on its own",
     "Because it always gives false signals"
    ],
    "e": "Because it doesn't show the real price, you must switch back to regular candles for precise stop levels."
   },
   {
    "q": "What is it mainly suited for?",
    "o": [
     "Trend visualisation and identifying direction",
     "Measuring daily volume precisely",
     "Precise price-based orders",
     "Working out what the broker charges per trade"
    ],
    "e": "Heikin Ashi is mainly suited to trend visualisation and identifying trend direction more clearly."
   }
  ]
 },
 "129": {
  "t": "The Renko Chart",
  "s": "The chart that ignores time completely",
  "cards": [
   {
    "t": "What is a Renko chart?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Renko chart</strong> is an alternative chart type built from BRICKS — a new brick only appears when price moves by a predefined amount, REGARDLESS of how much time has passed.</p>"
   },
   {
    "t": "How is it radically different from a regular candlestick chart?",
    "b": "<p>A regular chart draws a candle for every <strong style=\"color:#CC66FF\">unit of time</strong> (e.g. every 5 minutes), whether or not the price moved — a Renko chart, by contrast, ignores time completely and focuses only on price movement.</p>"
   },
   {
    "t": "Why does it help filter out 'noise'?",
    "b": "<p>Because a Renko brick only appears on significant price movement, <strong style=\"color:#CC66FF\">tiny, insignificant fluctuations (noise) are filtered out automatically</strong> — this can give a cleaner, simpler trend visualisation.</p>"
   },
   {
    "t": "What's the drawback of losing the time information?",
    "b": "<p>Because a Renko chart <strong style=\"color:#CC66FF\">doesn't show how much time passed</strong> between two bricks, you lose the information of whether a move happened quickly or slowly — which can matter for certain strategies.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is a Renko chart based on?",
    "o": [
     "Candles drawn at fixed time intervals",
     "Measuring exactly how many minutes or hours have passed",
     "Predefined amounts of price movement, in the form of bricks",
     "How much the broker bills per day, in forints"
    ],
    "e": "A Renko chart is built from bricks; a new one appears only after a predefined price movement."
   },
   {
    "q": "How does it differ from a regular candlestick chart?",
    "o": [
     "It ignores time completely and focuses only on price",
     "A Renko chart can be applied only in forex",
     "There's no meaningful difference between them",
     "A Renko chart is always much more colourful than a regular one"
    ],
    "e": "A regular chart follows time; Renko ignores it completely."
   },
   {
    "q": "Why does it help filter out noise?",
    "o": [
     "Because a Renko chart always shows false, distorted data",
     "Because a Renko chart never reacts to any price movement",
     "It doesn't, it shows as much noise as any other chart",
     "A new brick appears only on significant moves, filtering small swings"
    ],
    "e": "Because a brick appears only on significant moves, small, insignificant fluctuations are filtered out."
   },
   {
    "q": "What's the drawback of missing time information?",
    "o": [
     "No drawback, it's always an advantage for the trader",
     "You lose information on how fast a move happened",
     "Because a Renko chart never shows the current price at all",
     "Because a Renko chart always gives the trader wrong data"
    ],
    "e": "A Renko chart doesn't show how much time passed, losing information on the move's speed."
   },
   {
    "q": "When does a new brick appear?",
    "o": [
     "Automatically after every set unit of time, always",
     "Only exactly once a day, solely at the open",
     "Only when price reaches a predefined threshold",
     "Never, the bricks stay fixed and unchanged forever"
    ],
    "e": "A new brick appears only when price reaches a predefined movement threshold."
   }
  ]
 },
 "130": {
  "t": "Diamond Top and Diamond Bottom",
  "s": "The rare but noteworthy diamond pattern",
  "cards": [
   {
    "t": "What is a Diamond Top?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Diamond Top</strong> is a rare reversal pattern consisting of a widening, then narrowing shape — visually like a diamond, at the end of an uptrend.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"54.0\" y1=\"70.0\" x2=\"54.0\" y2=\"94.9\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"46.0\" y=\"78.3\" width=\"16\" height=\"12.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"86.0\" y1=\"36.9\" x2=\"86.0\" y2=\"94.9\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"78.0\" y=\"53.4\" width=\"16\" height=\"24.9\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"118.0\" y1=\"12.0\" x2=\"118.0\" y2=\"70.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"36.9\" width=\"16\" height=\"16.6\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"28.6\" x2=\"150.0\" y2=\"94.9\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"36.9\" width=\"16\" height=\"41.4\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"45.1\" x2=\"182.0\" y2=\"103.1\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"70.0\" width=\"16\" height=\"8.3\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"214.0\" y1=\"61.7\" x2=\"214.0\" y2=\"111.4\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"206.0\" y=\"70.0\" width=\"16\" height=\"24.9\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"246.0\" y1=\"86.6\" x2=\"246.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"238.0\" y=\"94.9\" width=\"16\" height=\"16.6\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Diamond Top: a formation that first widens, then narrows</p>"
   },
   {
    "t": "The pattern has two phases",
    "b": "<p>The first half of a Diamond resembles a <strong style=\"color:#CC66FF\">broadening triangle</strong> (ever larger swings), the second half a <strong style=\"color:#CC66FF\">narrowing triangle</strong> (ever smaller swings) — together giving the diamond shape.</p>"
   },
   {
    "t": "Why is this pattern rare?",
    "b": "<p>The Diamond <strong style=\"color:#CC66FF\">occurs relatively rarely</strong> in clean form in real markets — many traders never meet one live, but it's worth recognising if it appears.</p>"
   },
   {
    "t": "What does a Diamond Bottom signal?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Diamond Bottom</strong> is its mirror image, at the end of a downtrend — similarly rare, but it can signal a bullish reversal if it forms and gets confirmed.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises a Diamond Top visually?",
    "o": [
     "Just one sharp peak with no other characteristic element",
     "Price moving in a steady, narrow band with unchanged swings",
     "A channel between two parallel lines",
     "A formation that first widens, then narrows, resembling a diamond"
    ],
    "e": "A Diamond Top consists of a widening, then narrowing shape, visually resembling a diamond."
   },
   {
    "q": "What are the two phases of the Diamond pattern?",
    "o": [
     "A widening, then a narrowing triangle-like part",
     "Just one phase, with no separate segments at all",
     "Two equal-sized parallel lines that never meet",
     "Only random, patternless movement, entirely without logic"
    ],
    "e": "The first half of a Diamond resembles a widening triangle, the second half a narrowing one."
   },
   {
    "q": "Why is the Diamond pattern rare?",
    "o": [
     "Because it's only theoretical and never really exists in practice",
     "Because it occurs only with cryptocurrencies, never other asset classes",
     "It occurs relatively rarely in clean form in real markets",
     "It isn't rare, it appears every day on every asset without exception"
    ],
    "e": "The Diamond occurs relatively rarely in clean form in real markets."
   },
   {
    "q": "What does a Diamond Top typically signal?",
    "o": [
     "Always an immediate, sharp plunge within the next minute, guaranteed",
     "A possible reversal at the end of an uptrend",
     "A continued rise, always, without exception in every case",
     "Nothing, it's just chart decoration with no real meaning"
    ],
    "e": "A Diamond Top is a reversal pattern appearing at the end of an uptrend, signalling a possible turn down."
   },
   {
    "q": "What is a Diamond Bottom?",
    "o": [
     "A measure of the daily average price that also affects the broker's commission",
     "The Diamond Top's mirror image, at the end of a downtrend, with a bullish signal",
     "A technical indicator that always tracks the daily average price precisely",
     "Exactly the same as a Diamond Top in every respect"
    ],
    "e": "A Diamond Bottom mirrors the Diamond Top, appearing at the end of a downtrend and possibly signalling a bullish reversal."
   }
  ]
 },
 "131": {
  "t": "The Concepts of Throwback and Pullback",
  "s": "Two types of retest after a breakout",
  "cards": [
   {
    "t": "What is a pullback?",
    "b": "<p>A <strong style=\"color:#CC66FF\">pullback</strong> happens when, after a SUPPORT is broken (downwards), price comes back and tests the former support (now resistance) from below before continuing to fall.</p>"
   },
   {
    "t": "What is a throwback?",
    "b": "<p>A <strong style=\"color:#CC66FF\">throwback</strong> is its mirror image: after a RESISTANCE is broken (upwards), price comes back and tests the former resistance (now support) from above before continuing to rise.</p>"
   },
   {
    "t": "Why does this matter as a practical application of role reversal?",
    "b": "<p>Both phenomena demonstrate the <strong style=\"color:#CC66FF\">role reversal</strong> principle learned earlier in action — whether the retest succeeds (whether the level holds its new role) can confirm or call into question whether the breakout was genuine.</p>"
   },
   {
    "t": "Why can this give a better entry than the breakout itself?",
    "b": "<p>Many traders enter <strong style=\"color:#CC66FF\">at the moment of the pullback/throwback</strong> instead of on the breakout — this can allow a tighter stop-loss and a better risk/reward than entering in the middle of the breakout.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is a pullback?",
    "o": [
     "When price returns from above after a resistance",
     "When, after a support breaks, price returns to test it from below",
     "The mandatory monthly review of backtest results",
     "The broker's daily report"
    ],
    "e": "A pullback happens when, after a support breaks downwards, price returns to test the former support from below."
   },
   {
    "q": "What is a throwback?",
    "o": [
     "When, after a resistance breaks, price returns to test it from above",
     "The name for hitting the daily limit",
     "A technical glitch on the chart",
     "The same as a pullback"
    ],
    "e": "A throwback happens when, after a resistance breaks upwards, price returns to test the former resistance from above."
   },
   {
    "q": "Which principle do pullbacks/throwbacks demonstrate?",
    "o": [
     "The daily economic calendar",
     "The role reversal principle",
     "The broker's execution model",
     "The Kelly bet-sizing formula"
    ],
    "e": "Pullbacks and throwbacks demonstrate role reversal: old support becomes resistance and vice versa."
   },
   {
    "q": "Why can a retest give a better entry than the breakout itself?",
    "o": [
     "Because it guarantees profit",
     "It doesn't, it's always worse",
     "Because you can never enter on the breakout",
     "It can allow a tighter stop and better risk/reward"
    ],
    "e": "Entering on the retest can allow a tighter stop and a better risk/reward ratio."
   },
   {
    "q": "What does a successful retest confirm?",
    "o": [
     "That the breakout was genuine",
     "Nothing — retests are pure coincidence",
     "That the breakout was false",
     "How much volume trades on an average day"
    ],
    "e": "A successful retest can confirm the original breakout was genuine, if the level holds its new role."
   }
  ]
 }
});

// ---- Part 6: lessons 138–161 ----
Object.assign(window.LESSONS_EN, {
 "138": {
  "t": "Elliott Wave Theory Basics",
  "s": "Five waves forward, three back — the market's rhythm",
  "cards": [
   {
    "t": "What is the core idea of Elliott Wave Theory?",
    "b": "<p>According to <strong style=\"color:#CC66FF\">Elliott Wave Theory</strong>, market prices move in repeating, identifiable wave patterns that reflect the rhythm of mass market psychology.</p>"
   },
   {
    "t": "The 5-wave impulse phase",
    "b": "<p>In the direction of the main trend the move consists of <strong style=\"color:#CC66FF\">5 waves</strong> (1, 2, 3, 4, 5 — where 1, 3 and 5 move with the trend, and 2 and 4 against it, as corrective waves).</p>"
   },
   {
    "t": "The 3-wave corrective phase",
    "b": "<p>The 5-wave impulse is followed by a <strong style=\"color:#CC66FF\">3-wave correction</strong> (labelled A, B, C) — it moves against the trend before a new impulse phase begins.</p>"
   },
   {
    "t": "Why is this theory difficult and disputed in practice?",
    "b": "<p>Elliott Wave counting is <strong style=\"color:#CC66FF\">extremely subjective</strong> — different traders can \"count\" the same chart differently, which makes objective, consistent application hard.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the core idea of Elliott Wave Theory?",
    "o": [
     "Market prices move in repeating, identifiable wave patterns",
     "The market moves completely randomly, with no pattern ever",
     "The market never shows any repeating structure in any case",
     "Only volume determines price, no other factor"
    ],
    "e": "Elliott Wave Theory holds that market prices move in repeating, identifiable wave patterns."
   },
   {
    "q": "How many waves make up the impulse phase in the main trend's direction?",
    "o": [
     "7 waves, the most common standard number for this phase",
     "5 waves",
     "3 waves, no other number ever occurs in this phase",
     "Just 1 wave, with no other element at all in the impulse phase"
    ],
    "e": "In the main trend's direction the move has 5 waves: 1, 3 and 5 with the trend, 2 and 4 against it."
   },
   {
    "q": "How many waves make up the corrective phase?",
    "o": [
     "Just 1 wave, with no other element at all in the corrective phase",
     "3 waves (A, B, C)",
     "5 waves, exactly as many as the impulse phase",
     "10 waves, which would be extremely many for this phase"
    ],
    "e": "The corrective phase has 3 waves (labelled A, B, C), moving against the trend."
   },
   {
    "q": "Why is applying Elliott Wave Theory in practice disputed?",
    "o": [
     "Because the theory can never be applied to any market in practice",
     "Wave counting is highly subjective; traders can interpret it differently",
     "It isn't disputed, it's always clear and objective for every trader",
     "Because it only makes sense in forex, never in other asset classes"
    ],
    "e": "Elliott Wave counting is extremely subjective, which makes objective, consistent application hard."
   },
   {
    "q": "Which waves move in the trend's direction in an impulse phase?",
    "o": [
     "No wave moves with the trend, they all move against it",
     "Waves 1, 3 and 5",
     "Only waves 2 and 4, no other wave moves in this direction",
     "Only wave 5, no other wave ever moves with the trend"
    ],
    "e": "In the impulse phase waves 1, 3 and 5 move with the trend, while waves 2 and 4 are corrective."
   }
  ]
 },
 "139": {
  "t": "Hammer and Shooting Star",
  "s": "Two specific, named variants of the Pin Bar",
  "cards": [
   {
    "t": "What is a Hammer?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Hammer</strong> is a candle with a long lower wick and a small upper body that appears at the END of a downtrend — it can signal a bullish reversal when it appears at the market's bottom.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"25.6\" width=\"16\" height=\"6.8\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Hammer: long lower wick, at the end of a downtrend</p>"
   },
   {
    "t": "What is a Shooting Star?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Shooting Star</strong> is its mirror image: a candle with a long upper wick and a small lower body appearing at the END of an uptrend — it can signal a bearish reversal.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"109.7\" width=\"16\" height=\"12.2\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Shooting Star: long upper wick, at the end of an uptrend</p>"
   },
   {
    "t": "How does it differ from an Inverted Hammer?",
    "b": "<p>An <strong style=\"color:#CC66FF\">Inverted Hammer</strong> has the same shape as a Shooting Star (long upper wick) but appears at the END of a downtrend — the difference lies in the CONTEXT, not the candle's shape.</p>"
   },
   {
    "t": "Why is trend position key, not just shape?",
    "b": "<p>The same candle shape <strong style=\"color:#CC66FF\">can mean something completely different</strong> depending on where it appears in the trend — so the candle's shape is never enough; context (where we are in the trend) matters just as much.</p>"
   }
  ],
  "qs": [
   {
    "q": "Where does the Hammer pattern typically appear?",
    "o": [
     "In the middle of an uptrend, never in any other situation",
     "Only in a sideways market, never with any other trend type",
     "At the end of a downtrend",
     "Only in the first minute of the day, never at another time"
    ],
    "e": "The Hammer typically appears at the end of a downtrend, signalling a bullish reversal."
   },
   {
    "q": "Where does the Shooting Star typically appear?",
    "o": [
     "At the end of an uptrend",
     "Only in the middle of the day, never forming at another time",
     "At the end of a downtrend, never in any other situation",
     "It never appears in any context, it's a purely theoretical pattern"
    ],
    "e": "The Shooting Star typically appears at the end of an uptrend, signalling a bearish reversal."
   },
   {
    "q": "How does the Inverted Hammer differ from the Shooting Star?",
    "o": [
     "Not at all, the two are exactly the same in every respect",
     "The Inverted Hammer is always bigger than the Shooting Star",
     "Same shape, but a different context (position in the trend)",
     "The Inverted Hammer occurs only in forex, never elsewhere"
    ],
    "e": "The Inverted Hammer has the same shape as the Shooting Star but appears at the end of a downtrend, in the opposite context."
   },
   {
    "q": "Why does context sometimes matter more than the candle's shape?",
    "o": [
     "It doesn't, only shape ever matters, without exception",
     "Because context never matters for any candlestick pattern",
     "Because every candle shape always means the same, regardless of context",
     "The same shape can mean different things depending on where it sits in the trend"
    ],
    "e": "The same candle shape can mean something completely different depending on where it appears in the trend."
   },
   {
    "q": "Which pattern has a long lower wick at the end of a downtrend?",
    "o": [
     "Hammer",
     "Engulfing, which always consists of two candles, not one",
     "Shooting Star, which actually always appears at the end of an uptrend",
     "Doji, which always has symmetrical wicks on both sides"
    ],
    "e": "The long-lower-wick pattern at the end of a downtrend is the Hammer, read as a bullish signal."
   }
  ]
 },
 "140": {
  "t": "Tweezer Top and Tweezer Bottom",
  "s": "Two candles with the same high or low",
  "cards": [
   {
    "t": "What is a Tweezer Top?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Tweezer Top</strong> is a two-candle pattern where both candles' highs are ALMOST EXACTLY the same height — appearing at the end of an uptrend as a bearish signal.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"12.0\" x2=\"134.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"48.2\" width=\"16\" height=\"72.5\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"12.0\" x2=\"166.0\" y2=\"120.8\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"41.0\" width=\"16\" height=\"58.0\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Tweezer Top: two candles with the same high</p>"
   },
   {
    "t": "What is a Tweezer Bottom?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Tweezer Bottom</strong> is its mirror image: two candles whose lows are almost exactly the same — at the end of a downtrend, as a bullish signal.</p>"
   },
   {
    "t": "Why does it signal a strong level?",
    "b": "<p>The fact that price <strong style=\"color:#CC66FF\">stopped at exactly the same level twice in a row</strong> strongly suggests there's real, significant support/resistance there — the market \"tried twice\" and stalled at the same place both times.</p>"
   },
   {
    "t": "Why is the signal stronger if the two candles have opposite colours?",
    "b": "<p>If in a Tweezer Top the first candle is <strong style=\"color:#CC66FF\">green and the second red</strong> (showing the shift in sentiment through the colour change too), the signal can be even more reliable than if both were the same colour.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises a Tweezer Top?",
    "o": [
     "Three equal-sized candles of the same colour in a row",
     "Two candles with nearly identical highs at the end of an uptrend",
     "A pattern of just one standalone candle on the chart",
     "Two candles with completely different, mismatched heights"
    ],
    "e": "A Tweezer Top is two candles with nearly identical highs at the end of an uptrend."
   },
   {
    "q": "Why does the Tweezer pattern signal a strong level?",
    "o": [
     "Price stalled at the same place twice, pointing to a real level",
     "It signals nothing, it's just a meaningless coincidence",
     "Because it consists of a single candle with no meaning of its own",
     "Because the Tweezer pattern always gives a false, misleading signal"
    ],
    "e": "Price stalling twice at the same level can point to real support/resistance."
   },
   {
    "q": "Why is it stronger if the two candles differ in colour?",
    "o": [
     "Because same-coloured candles always give a stronger signal",
     "Because colour is purely an aesthetic, decorative matter",
     "Opposite colours can also signal a shift in sentiment",
     "It can't be stronger, colour never matters in any case"
    ],
    "e": "Opposite-coloured candles can also signal a shift in sentiment, strengthening the signal."
   },
   {
    "q": "What is a Tweezer Bottom?",
    "o": [
     "The official, pre-announced close of the trading day",
     "The Tweezer Top's mirror image, at the end of a downtrend, with a bullish signal",
     "Two peaks at the same height, with a bearish signal",
     "Exactly the same as a Tweezer Top in every respect"
    ],
    "e": "A Tweezer Bottom mirrors the Tweezer Top, at the end of a downtrend, with a bullish signal."
   },
   {
    "q": "In which context is this pattern most significant?",
    "o": [
     "It's always insignificant, never worth taking into account",
     "At an important level, at the end of a trend",
     "In the middle of a sideways market, regardless of level",
     "Only right in the middle of a sideways market, with no context"
    ],
    "e": "Like other signals, the Tweezer pattern is most significant at the end of a trend, at an important level."
   }
  ]
 },
 "141": {
  "t": "Volume Climax (Buying/Selling Climax)",
  "s": "When the highest volume may mark the end of a move",
  "cards": [
   {
    "t": "What is a Buying Climax?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Buying Climax</strong> occurs when, at the end of a long rise, price reaches a new high on EXTREMELY high volume — many \"panic\" into the market then, afraid of missing out.</p>"
   },
   {
    "t": "Why can it signal a reversal rather than continuation?",
    "b": "<p>Extremely high volume at the end of a long move often means <strong style=\"color:#CC66FF\">the last, late buyers have also jumped in</strong> — if everyone who wanted in is already in, who's left to push the price higher?</p>"
   },
   {
    "t": "What is a Selling Climax?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Selling Climax</strong> is its mirror image: at the end of a long fall, price reaches a new low on extremely high volume — the exhaustion of panic selling can often signal a reversal is near.</p>"
   },
   {
    "t": "Why be careful with this signal too?",
    "b": "<p>A climax <strong style=\"color:#CC66FF\">doesn't guarantee an immediate reversal</strong> — it's worth waiting for confirmation (e.g. falling volume over the following days, or an opposite-direction candle) before deciding on it alone.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is a Buying Climax?",
    "o": [
     "A new high on extreme volume at the end of a long rise",
     "A slow, low-volume rise after a sideways phase",
     "The name of the daily opening price",
     "A low-volume, slow rise"
    ],
    "e": "A Buying Climax is a new high reached on extreme volume at the end of a long rise."
   },
   {
    "q": "Why can a Buying Climax signal a reversal?",
    "o": [
     "Because volume never matters",
     "It only ever signals continuation",
     "Because a climax is always false data",
     "The last buyers have jumped in, leaving fewer to push further"
    ],
    "e": "Extreme volume can show the last buyers have jumped in, leaving fewer to push the price higher."
   },
   {
    "q": "What is a Selling Climax?",
    "o": [
     "A low-volume, slow fall",
     "Extreme volume at the end of a long fall, at a new low",
     "The same as a Buying Climax",
     "The broker's annual report"
    ],
    "e": "A Selling Climax is a new low reached on extreme volume at the end of a long fall."
   },
   {
    "q": "Why wait for confirmation after a climax signal?",
    "o": [
     "No need, it can be traded immediately",
     "Because a climax always lasts two weeks",
     "Because the law requires waiting",
     "An immediate reversal isn't guaranteed, so it's worth waiting"
    ],
    "e": "A climax doesn't guarantee an immediate reversal, so wait for confirmation (falling volume, an opposite candle)."
   },
   {
    "q": "What links the two types of climax?",
    "o": [
     "Both are broker manipulation",
     "Both are possible exhaustion signals driven by extreme volume",
     "Nothing, they're completely unrelated phenomena",
     "Both occur only on Fridays"
    ],
    "e": "Both climax types are events on extreme volume that signal a possible exhaustion of the move."
   }
  ]
 },
 "142": {
  "t": "The Megaphone Pattern (Broadening Formation)",
  "s": "When the market becomes ever more unpredictable",
  "cards": [
   {
    "t": "What is the Megaphone pattern?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Megaphone (Broadening Formation)</strong> is the opposite of a triangle: price moves in an ever-WIDENING range, with highs getting higher and lows getting lower.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"86.0\" y1=\"61.7\" x2=\"86.0\" y2=\"78.3\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"78.0\" y=\"67.2\" width=\"16\" height=\"5.5\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"118.0\" y1=\"53.4\" x2=\"118.0\" y2=\"89.3\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"61.7\" width=\"16\" height=\"19.3\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"39.6\" x2=\"150.0\" y2=\"100.4\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"53.4\" width=\"16\" height=\"41.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"25.8\" x2=\"182.0\" y2=\"114.2\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"45.1\" width=\"16\" height=\"63.5\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"214.0\" y1=\"12.0\" x2=\"214.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"206.0\" y=\"34.1\" width=\"16\" height=\"88.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Megaphone: an ever-widening, less predictable price range</p>"
   },
   {
    "t": "What does it signal about market sentiment?",
    "b": "<p>The widening range signals <strong style=\"color:#CC66FF\">rising uncertainty and emotional mood swings</strong> among market participants — an ever-greater disagreement about the asset's real value.</p>"
   },
   {
    "t": "Why is this pattern hard to trade?",
    "b": "<p>Because the Megaphone <strong style=\"color:#CC66FF\">has no clear, narrowing breakout point</strong>, timing an entry is much harder than with a triangle — unpredictability is the very essence of the pattern.</p>"
   },
   {
    "t": "Why is it riskier for most traders?",
    "b": "<p>Because of the rising volatility, the Megaphone carries <strong style=\"color:#CC66FF\">greater risk</strong> than most other chart patterns — many experienced traders prefer to avoid markets with such unpredictable patterns.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Megaphone (Broadening Formation)?",
    "o": [
     "Only flat, unchanging movement with no other feature on the chart",
     "Two parallel straight lines that never diverge at any point",
     "An ever-narrowing price range that gradually tightens",
     "An ever-widening range, with higher highs and lower lows"
    ],
    "e": "The Megaphone is an ever-widening price range, with highs getting higher and lows lower."
   },
   {
    "q": "How is the Megaphone the opposite of a triangle?",
    "o": [
     "It isn't, the two are actually the same in every respect",
     "A triangle narrows, a Megaphone widens",
     "A Megaphone is always smaller than any triangle",
     "Only their colours differ, every other trait is identical"
    ],
    "e": "The Megaphone is a triangle's opposite: a triangle shows a narrowing range, a Megaphone a widening one."
   },
   {
    "q": "What does the Megaphone signal about market sentiment?",
    "o": [
     "Nothing, just random movement with no meaning on the chart",
     "Rising uncertainty and disagreement among participants",
     "Complete calm and agreement among market participants",
     "Always an immediate trend reversal, without exception"
    ],
    "e": "The widening range signals rising uncertainty and growing disagreement among market participants."
   },
   {
    "q": "Why is the Megaphone hard to trade?",
    "o": [
     "Because it's purely theoretical and never actually occurs in practice",
     "It isn't, it's always as easy as any other pattern",
     "There's no clear, narrowing breakout point, which makes timing hard",
     "Because the Megaphone never moves, staying at a fixed price"
    ],
    "e": "The Megaphone has no clear, narrowing breakout point, making entry timing much harder."
   },
   {
    "q": "Why do many experienced traders avoid Megaphone markets?",
    "o": [
     "Rising volatility means higher risk than with other patterns",
     "Because the law bans trading such patterns in every jurisdiction",
     "Because they always bring guaranteed profit, so they're too easy",
     "Because the Megaphone never appears in real markets"
    ],
    "e": "Because of rising volatility, the Megaphone carries greater risk, so many experienced traders avoid it."
   }
  ]
 },
 "149": {
  "t": "The Abandoned Baby Pattern",
  "s": "The rare but very strong two-gap reversal pattern",
  "cards": [
   {
    "t": "What is the Abandoned Baby pattern?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Abandoned Baby</strong> is a three-candle pattern: a strong directional candle is followed by a Doji separated from its neighbours by a GAP on both sides, then a strong candle in the opposite direction.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"12.0\" x2=\"118.0\" y2=\"80.7\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"16.3\" width=\"16\" height=\"55.9\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"93.6\" x2=\"150.0\" y2=\"110.8\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"102.2\" width=\"16\" height=\"2.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"37.8\" x2=\"182.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"46.4\" width=\"16\" height=\"77.3\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Bullish Abandoned Baby: gap down to the Doji, then gap up to the strong green candle</p>"
   },
   {
    "t": "Why is it rarer than the Morning/Evening Star?",
    "b": "<p>Unlike the Morning/Evening Star, where a lack of overlap is enough, the Abandoned Baby needs <strong style=\"color:#CC66FF\">real, clean GAPS</strong> on both sides — which makes it rarer, but when it appears it is considered a stronger signal.</p>"
   },
   {
    "t": "Why is it such a strong signal?",
    "b": "<p>The double gap shows the market <strong style=\"color:#CC66FF\">switched mood suddenly and dramatically</strong> — first \"breaking away\" in one direction, then, after a Doji of indecision, \"breaking away\" back the other way.</p>"
   },
   {
    "t": "Why does volume confirmation matter here too?",
    "b": "<p>As with every rare, strong signal, the Abandoned Baby is <strong style=\"color:#CC66FF\">more reliable with high volume</strong> — confirming that real, significant market force was behind the sudden shift in sentiment.</p>"
   }
  ],
  "qs": [
   {
    "q": "What does the Abandoned Baby pattern consist of?",
    "o": [
     "Two consecutive Dojis with no gap",
     "Five equal-sized candles placed one after another",
     "A strong candle, a Doji separated by gaps, then an opposite candle",
     "A matching pair of same-coloured candles"
    ],
    "e": "The Abandoned Baby is a strong directional candle, a Doji gapped on both sides, then an opposite candle."
   },
   {
    "q": "How is the Abandoned Baby rarer than the Morning/Evening Star?",
    "o": [
     "It needs real, clean gaps on both sides, not just a lack of overlap",
     "Because the Abandoned Baby occurs only in forex, never in other markets",
     "Because the Abandoned Baby appears only on weekly charts",
     "It isn't rarer, both patterns are equally common in real markets"
    ],
    "e": "The Abandoned Baby needs real gaps on both sides, which makes the pattern rarer."
   },
   {
    "q": "Why is the Abandoned Baby such a strong signal?",
    "o": [
     "The double gap shows a dramatic, sudden shift in market mood",
     "It isn't strong, traders can often safely ignore it",
     "Because it always signals an immediate, continuing trend",
     "Because it occurs frequently and regularly"
    ],
    "e": "The double gap shows the market switched mood suddenly and dramatically."
   },
   {
    "q": "Why does volume matter for the Abandoned Baby too?",
    "o": [
     "Low volume always gives a more reliable signal for this pattern",
     "High volume can confirm real market force behind the mood shift",
     "Volume doesn't matter at all for this particular pattern",
     "Volume matters only on the Doji, not on the other candles"
    ],
    "e": "An Abandoned Baby with high volume is more reliable, because it confirms real market force."
   },
   {
    "q": "What characterises the Doji in the Abandoned Baby pattern?",
    "o": [
     "A large-bodied, long-wicked candle that stands out from the pattern",
     "A small-bodied candle separated by gaps on both sides",
     "It appears only when the market is officially closed that day",
     "It's always missing from the pattern, existing only in the description"
    ],
    "e": "In the Abandoned Baby the Doji has a small body and is separated by real gaps on both sides."
   }
  ]
 },
 "150": {
  "t": "The Kicker Pattern",
  "s": "One of the fastest, most decisive reversal signals",
  "cards": [
   {
    "t": "What is the Kicker pattern?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Kicker</strong> is a two-candle pattern: a strong directional candle is followed by an IMMEDIATE, OPPOSITE candle that opens with a GAP the other way and is itself strong and long-bodied.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"18.1\" x2=\"134.0\" y2=\"91.4\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"30.3\" width=\"16\" height=\"48.8\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"12.0\" x2=\"166.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"24.2\" width=\"16\" height=\"97.7\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Bullish Kicker: after a red candle, a strong green candle gapping up</p>"
   },
   {
    "t": "Why is this signal so strong and immediate?",
    "b": "<p>The Kicker is often linked to <strong style=\"color:#CC66FF\">unexpected, significant news</strong> that completely changes market sentiment overnight — no gradual transition, just an immediate, sharp switch.</p>"
   },
   {
    "t": "How does it differ from the Engulfing pattern?",
    "b": "<p>In the Kicker the second candle <strong style=\"color:#CC66FF\">opens with a GAP</strong> the other way (no overlap with the previous candle), whereas in the Engulfing the second candle continues from where the first ended, just \"engulfing\" it with a larger body.</p>"
   },
   {
    "t": "Why do so many traders watch this pattern closely?",
    "b": "<p>The Kicker gives a <strong style=\"color:#CC66FF\">clean, unambiguous signal</strong> — no ambiguity or gradual transition, which appeals to many, although, as with every pattern, confirmation (volume) matters here too.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Kicker pattern?",
    "o": [
     "Two overlapping candles of the same colour",
     "Two gradually similar-direction candles that form slowly",
     "A strong candle, then an immediate opposite candle opening with a gap",
     "Three equal-sized candles placed one after another"
    ],
    "e": "The Kicker is a strong directional candle followed by an opposite candle that opens with a gap."
   },
   {
    "q": "Why is the Kicker signal so immediate and strong?",
    "o": [
     "Because it always signals slow, gradual change",
     "Because it always forms gradually and slowly over several days",
     "It's weak — a Kicker rarely deserves attention",
     "It's often tied to unexpected, significant news that instantly shifts sentiment"
    ],
    "e": "The Kicker is often tied to unexpected, significant news that instantly changes market sentiment."
   },
   {
    "q": "How does the Kicker differ from the Engulfing pattern?",
    "o": [
     "The Kicker is always smaller than the Engulfing, for sure",
     "No meaningful difference, the two are practically identical",
     "In a Kicker there's a gap between the candles; in an Engulfing there isn't",
     "The Engulfing never signals a reversal, it means something else"
    ],
    "e": "In a Kicker the second candle opens with a gap, whereas the Engulfing has no gap, just engulfing."
   },
   {
    "q": "Why does the Kicker pattern appeal to many traders?",
    "o": [
     "Because it always gives a false signal, so it's easy to spot and avoid",
     "Because it often gives misleading, ambiguous signals",
     "It gives a clean, clear signal without ambiguity",
     "Because it's always the weakest signal of all patterns"
    ],
    "e": "The Kicker gives a clean, unambiguous signal, which appeals to many traders."
   },
   {
    "q": "What is the formation of a Kicker often linked to?",
    "o": [
     "Only the weekend close, no other event at all",
     "Changes in the broker's commission, no other factor",
     "Only average daily volume, no other factor at all",
     "Unexpected, significant news or events"
    ],
    "e": "The Kicker pattern is often linked to unexpected, significant news or events."
   }
  ]
 },
 "151": {
  "t": "The Money Flow Index (MFI)",
  "s": "The volume-weighted cousin of the RSI",
  "cards": [
   {
    "t": "What is the Money Flow Index?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Money Flow Index (MFI)</strong> is a 0–100 oscillator that works much like the RSI but also builds VOLUME into the calculation — which is why it's often called a \"volume-weighted RSI\".</p>"
   },
   {
    "t": "How does it differ from the plain RSI?",
    "b": "<p>While the RSI looks only at <strong style=\"color:#CC66FF\">price change</strong>, the MFI considers HOW MUCH volume accompanied that price change — adding an extra dimension to judging overbought/oversold conditions.</p>"
   },
   {
    "t": "How do we interpret MFI levels?",
    "b": "<p>Traditionally <strong style=\"color:#CC66FF\">above 80 signals overbought, below 20 oversold</strong>, like the RSI — but because it accounts for volume, some consider it more reliable in certain situations.</p>"
   },
   {
    "t": "Why can it be useful to look for MFI divergence?",
    "b": "<p>MFI divergence (when price and the MFI move in opposite directions) can give <strong style=\"color:#CC66FF\">extra confirmation</strong> compared with an RSI-based divergence, because the volume dimension reflects different information.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the Money Flow Index?",
    "o": [
     "A momentum oscillator without volume",
     "A purely price-based oscillator that ignores volume",
     "A volume-weighted oscillator similar to the RSI",
     "A simple, standalone measure of average daily volume"
    ],
    "e": "The MFI is a volume-weighted oscillator that works like the RSI but also takes volume into account."
   },
   {
    "q": "How does it differ from the plain RSI?",
    "o": [
     "There's really no meaningful difference between them ever",
     "The RSI always gives much more accurate results than the MFI",
     "It considers how much volume accompanied the move",
     "The MFI can only be calculated in forex, nowhere else"
    ],
    "e": "While the RSI looks only at price change, the MFI also considers the volume behind it."
   },
   {
    "q": "Above what level is it considered overbought?",
    "o": [
     "Above 80",
     "Above 50, which is the midpoint",
     "Above 10, which counts as an extremely low threshold",
     "There's no overbought level, the MFI moves in an unlimited range"
    ],
    "e": "Traditionally an MFI value above 80 is considered overbought."
   },
   {
    "q": "Why is it useful to look for MFI divergence alongside the RSI?",
    "o": [
     "It can give extra confirmation thanks to the volume dimension",
     "Because the MFI can never show divergence in any case",
     "It isn't, it's needless duplication of two identical signals",
     "Because the MFI always shows exactly the same as the RSI"
    ],
    "e": "MFI divergence can give extra confirmation because the volume dimension reflects different information."
   },
   {
    "q": "Why is it sometimes called a 'volume-weighted RSI'?",
    "o": [
     "Because its formula is exactly the same as the classic RSI's",
     "Because it works with similar logic but also builds in volume",
     "Because it measures only volume and ignores price entirely",
     "Because the RSI's inventor discovered it by accident, through a calculation error"
    ],
    "e": "The MFI is called that because it uses similar logic to the RSI but also builds in volume."
   }
  ]
 },
 "152": {
  "t": "The Philosophy of Price Action Trading",
  "s": "When you rely on the chart itself instead of indicators",
  "cards": [
   {
    "t": "What is price action trading?",
    "b": "<p><strong style=\"color:#CC66FF\">Price action trading</strong> is a philosophy holding that raw price movement (candles, patterns, support/resistance) gives enough information to make decisions, without indicators.</p>"
   },
   {
    "t": "Why do some choose this \"indicator-free\" approach?",
    "b": "<p>Price action advocates argue that <strong style=\"color:#CC66FF\">indicators only give LAGGING, derived</strong> information from price — why not look at price itself, if it's the primary, real data?</p>"
   },
   {
    "t": "What's the argument for indicators instead?",
    "b": "<p>Indicator advocates argue that extra tools give <strong style=\"color:#CC66FF\">more objective, less subjective</strong> confirmation — reading raw price action depends heavily on the trader's experience and interpretation.</p>"
   },
   {
    "t": "Why aren't the two mutually exclusive?",
    "b": "<p>Most experienced traders sit somewhere <strong style=\"color:#CC66FF\">in between</strong> — combining price action basics (candles, patterns, levels) with a few well-understood indicators, rather than choosing one extreme exclusively.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the basic philosophy of price action trading?",
    "o": [
     "Raw price movement gives enough information, even without indicators",
     "Relying only on the broker's recommendations, ignoring other sources",
     "Never looking at the chart, deciding only from the news",
     "Relying solely on indicators, ignoring the chart"
    ],
    "e": "Price action trading holds that raw price movement gives enough information for decision-making."
   },
   {
    "q": "Why do some choose the indicator-free approach?",
    "o": [
     "Because indicators are banned on some platforms in every jurisdiction",
     "Because indicators always cost more than the price action approach",
     "Because indicators always give false signals in every case",
     "Indicators only give lagging information derived from price"
    ],
    "e": "Price action advocates argue indicators only give lagging information derived from price."
   },
   {
    "q": "What is the argument for indicators versus pure price action?",
    "o": [
     "Indicators are always needless and can always be safely skipped",
     "Indicators never give useful information in any case",
     "There's no argument for indicators, they're always completely useless",
     "They can give more objective, less subjective confirmation"
    ],
    "e": "Indicator advocates argue extra tools give more objective, less subjective confirmation."
   },
   {
    "q": "How do most experienced traders approach this question?",
    "o": [
     "Combining price action basics with a few well-understood indicators",
     "Always choosing one extreme or the other exclusively",
     "Relying only on the news instead of both approaches",
     "Never using either a chart or an indicator for any decision"
    ],
    "e": "Most experienced traders combine price action basics with a few well-understood indicators."
   },
   {
    "q": "What do price action advocates point to against indicators?",
    "o": [
     "That indicators give lagging information derived from price",
     "That indicators never existed in trading practice",
     "That indicators only work reliably in forex",
     "That indicators are always more accurate than raw price"
    ],
    "e": "Price action advocates point out that indicators give lagging information derived from price."
   }
  ]
 },
 "153": {
  "t": "Multi-Timeframe Support/Resistance",
  "s": "Why a level is stronger if it shows on several timeframes",
  "cards": [
   {
    "t": "What happens if a level appears on several timeframes?",
    "b": "<p>If a support/resistance level is clearly visible <strong style=\"color:#CC66FF\">not just on the 5-minute chart but on the hourly or daily too</strong>, that significantly confirms the level's relevance — traders on different horizons may all be watching it.</p>"
   },
   {
    "t": "How do we apply this in practice?",
    "b": "<p>Before trading it's worth <strong style=\"color:#CC66FF\">checking the higher-timeframe chart</strong> too and marking the levels that look important there — these deserve more weight in shorter-timeframe decisions as well.</p>"
   },
   {
    "t": "Why isn't looking only at your trading timeframe enough?",
    "b": "<p>If you focus solely <strong style=\"color:#CC66FF\">on your 1-minute chart</strong>, you can easily overlook an important daily-level support/resistance that can significantly affect short-term moves too.</p>"
   },
   {
    "t": "This is a special case of confluence",
    "b": "<p>Multi-timeframe level agreement is really a special form of the <strong style=\"color:#CC66FF\">confluence principle</strong> learned earlier — only here it's not different INDICATORS but different TIMEFRAMES that confirm the same level.</p>"
   }
  ],
  "qs": [
   {
    "q": "What does it mean if a level appears on several timeframes?",
    "o": [
     "It always means a false signal, regardless of the number of timeframes",
     "It significantly confirms the level's relevance, since more traders may watch it",
     "Nothing, it's just a coincidence across timeframes",
     "It only matters if the level appears at the weekend"
    ],
    "e": "A level appearing on several timeframes significantly confirms its relevance, as more traders may watch it."
   },
   {
    "q": "How do we apply multi-timeframe analysis in practice?",
    "o": [
     "Never looking at any timeframe other than the one we trade",
     "Hopping between charts arbitrarily with no plan",
     "Looking only at the shortest timeframe, considering nothing else",
     "Checking the higher-timeframe chart too and marking the important levels there"
    ],
    "e": "Before trading, check the higher-timeframe chart too and mark the levels that matter there."
   },
   {
    "q": "Why isn't it enough to focus only on your own trading timeframe?",
    "o": [
     "Because only the lowest timeframe ever really counts",
     "You can easily overlook an important higher-timeframe level",
     "It is enough, nothing else is ever needed",
     "Because higher timeframes are never relevant to short-term trading"
    ],
    "e": "Focusing only on your own timeframe, you can overlook an important higher-timeframe level."
   },
   {
    "q": "Which principle learned earlier is multi-timeframe level agreement a special case of?",
    "o": [
     "Fibonacci retracement, which is a separate, standalone concept",
     "The Kelly Criterion, which is solely about position sizing",
     "Trading tilt, which is a psychological concept",
     "The confluence principle"
    ],
    "e": "Multi-timeframe level agreement is a special form of the confluence principle."
   },
   {
    "q": "Why is a support also visible on the daily chart stronger?",
    "o": [
     "It isn't, it's equally significant on every timeframe",
     "Because the daily chart is always less accurate than shorter timeframes",
     "Because the 1-minute chart never shows real levels in practice",
     "More traders on different horizons may watch and react to it"
    ],
    "e": "A support visible on the daily chart is stronger because a wider range of traders on different horizons may watch it."
   }
  ]
 },
 "160": {
  "t": "Wyckoff Method Basics",
  "s": "The classic theory of accumulation and distribution phases",
  "cards": [
   {
    "t": "What is the core idea of the Wyckoff Method?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Wyckoff Method</strong> assumes that large, \"informed\" market players (the \"composite man\") deliberately build and close their positions through defined phases that can be recognised from chart patterns.</p>"
   },
   {
    "t": "What is the accumulation phase?",
    "b": "<p><strong style=\"color:#CC66FF\">Accumulation</strong> is a sideways period where large players are presumed to build positions quietly and gradually before a significant rise begins — typically appearing after a long decline.</p>"
   },
   {
    "t": "What is the distribution phase?",
    "b": "<p><strong style=\"color:#CC66FF\">Distribution</strong> is its mirror image: a sideways period after a long rise, where large players are presumed to gradually sell their positions before a significant decline begins.</p>"
   },
   {
    "t": "Why is this method difficult and disputed?",
    "b": "<p>As with Elliott Waves, identifying Wyckoff phases is <strong style=\"color:#CC66FF\">highly subjective</strong> — it's hard to tell objectively, in real time, whether we're in accumulation or just a plain sideways market.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the core idea of the Wyckoff Method?",
    "o": [
     "Only volume determines everything, no other factor is relevant",
     "Large, informed players deliberately build and close their positions",
     "It's only theoretical and never actually used in practice",
     "Prices react exclusively to news"
    ],
    "e": "The Wyckoff Method assumes large, informed players deliberately build their positions through defined phases."
   },
   {
    "q": "What characterises the accumulation phase?",
    "o": [
     "Always an immediate, sharp rise, for certain",
     "A sideways phase after a long fall where large players build positions",
     "A sideways phase after a long rise, signalling continuation",
     "It occurs only in the first minute of the day, never at another time"
    ],
    "e": "Accumulation is a sideways period after a long fall where large players presumably build positions."
   },
   {
    "q": "What characterises the distribution phase?",
    "o": [
     "A sideways phase after a long rise where large players sell",
     "A sideways phase after a long fall, signalling a continued decline",
     "It occurs only in forex, never in other asset classes",
     "It always means an immediate, sharp fall, for certain"
    ],
    "e": "Distribution is a sideways period after a long rise where large players sell their positions."
   },
   {
    "q": "Why is applying the Wyckoff Method in practice disputed?",
    "o": [
     "Because the Wyckoff Method can never be applied to any market in practice",
     "It isn't disputed, it's always objective and clear for every trader",
     "Because it only works for stocks, never other asset classes",
     "Identifying the phases is highly subjective and hard to judge in real time"
    ],
    "e": "Identifying Wyckoff phases is highly subjective and hard to judge objectively in real time."
   },
   {
    "q": "Who does the 'composite man' represent in the Wyckoff Method?",
    "o": [
     "The broker's CEO, who personally makes every decision",
     "A technical indicator that measures daily momentum precisely",
     "A theoretical construct symbolising the behaviour of large players",
     "A specific, real, identifiable person actively trading in the market"
    ],
    "e": "The 'composite man' is a theoretical construct symbolising the combined behaviour of large, informed players."
   }
  ]
 },
 "161": {
  "t": "Market Structure and Break of Structure (BOS)",
  "s": "Modern trading jargon: when the trend officially breaks",
  "cards": [
   {
    "t": "What is market structure?",
    "b": "<p><strong style=\"color:#CC66FF\">Market structure</strong> is the sequence of successive highs and lows that defines the trend's character — rising highs/lows (higher highs/higher lows) in an uptrend, the reverse in a downtrend.</p>"
   },
   {
    "t": "What is a Break of Structure (BOS)?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Break of Structure</strong> occurs when price convincingly breaks the previous trend pattern in the CONFIRMING direction — e.g. a new, higher high forming in an uptrend, continuing the pattern.</p>"
   },
   {
    "t": "How does it differ from a classic trendline break?",
    "b": "<p>The BOS concept focuses <strong style=\"color:#CC66FF\">on the structure of highs/lows</strong>, not a drawn trendline — a more modern approach stemming from \"smart money\" concepts that uses more objective reference points (specific price levels).</p>"
   },
   {
    "t": "Why does it matter for confirming trend continuation?",
    "b": "<p>A BOS <strong style=\"color:#CC66FF\">confirms the trend is still in force</strong> — if price can't make a new high/low in the trend's direction, that can be a warning sign the trend may be weakening.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is market structure?",
    "o": [
     "The exchange's official opening schedule on every trading day",
     "The broker's published daily report on the state of the market",
     "The trading platform's font and visual display",
     "The sequence of successive highs and lows"
    ],
    "e": "Market structure is the sequence of successive highs and lows that defines the trend's character."
   },
   {
    "q": "What is a Break of Structure (BOS)?",
    "o": [
     "When price confirms the trend with a new high in its direction",
     "When the trend reverses completely and immediately, in every case",
     "A type of position-sizing formula that calculates risk",
     "The broker's monthly maintenance pause in platform operation"
    ],
    "e": "A BOS occurs when price convincingly breaks the previous pattern in the confirming direction."
   },
   {
    "q": "How does a BOS differ from a classic trendline break?",
    "o": [
     "A trendline break always requires a BOS as a precondition",
     "It focuses on the concrete structure of highs/lows, not a drawn line",
     "No difference, they're two names for the same phenomenon",
     "A BOS only makes sense for commodity futures"
    ],
    "e": "A BOS focuses on the structure of highs/lows, using more objective reference points."
   },
   {
    "q": "What does a BOS confirm about the trend?",
    "o": [
     "The broker's opening price that day, nothing else",
     "The daily trading limit level, it has no other function",
     "An immediate, certain reversal of the trend in every case",
     "That the trend is still in force"
    ],
    "e": "A Break of Structure confirms that the trend is still in force."
   },
   {
    "q": "Why is it a warning sign if price can't make a new high in the trend's direction?",
    "o": [
     "It isn't, it's always a neutral, meaningless event on the chart",
     "It always means a market pause is coming soon",
     "It can point to the trend weakening or running out of steam",
     "It only ever signals a technical problem at the broker"
    ],
    "e": "If price can't make a new extreme in the trend's direction, it can point to the trend weakening."
   }
  ]
 }
});

// ---- Part 7: lessons 162–184 ----
Object.assign(window.LESSONS_EN, {
 "162": {
  "t": "Change of Character (CHoCH)",
  "s": "The first sign that something has changed in the trend",
  "cards": [
   {
    "t": "What is a Change of Character (CHoCH)?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Change of Character</strong> is the FIRST sign that a trend may be reversing — when price breaks a significant structural level in the direction OPPOSITE to the trend so far.</p>"
   },
   {
    "t": "How does it differ from a Break of Structure?",
    "b": "<p>While a <strong style=\"color:#CC66FF\">BOS confirms trend continuation</strong>, a CHoCH signals exactly the OPPOSITE — the first significant break of the existing trend structure.</p>"
   },
   {
    "t": "Why is a CHoCH only a \"warning\", not a sure signal?",
    "b": "<p>A CHoCH <strong style=\"color:#CC66FF\">doesn't guarantee</strong> a full trend reversal — it only shows the previous structure has broken and you should be more alert, perhaps watching for a new structure in the opposite direction to form.</p>"
   },
   {
    "t": "How do traders use CHoCH in practice?",
    "b": "<p>When a CHoCH appears, many <strong style=\"color:#CC66FF\">become more cautious with with-trend positions</strong> and wait for a confirming signal (e.g. another BOS pointing the new way) before fully switching to the new direction.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is a Change of Character?",
    "o": [
     "The first sign that the trend is accelerating",
     "The first sign that a trend may be reversing",
     "Confirmation that the trend is continuing",
     "Automatic Kelly Criterion calculation of position size"
    ],
    "e": "A Change of Character is the first sign that a trend may be reversing."
   },
   {
    "q": "How does it differ from a BOS?",
    "o": [
     "Not at all, they're completely identical",
     "A CHoCH is always stronger than a BOS",
     "A BOS signals continuation, a CHoCH reversal",
     "A BOS never occurs"
    ],
    "e": "A BOS confirms trend continuation; a CHoCH signals the first break of the structure."
   },
   {
    "q": "Why is a CHoCH only a warning?",
    "o": [
     "Because it always guarantees a reversal",
     "Because it's always a false signal",
     "Because it never really occurs",
     "It doesn't guarantee a full reversal, only that the structure has broken"
    ],
    "e": "A CHoCH doesn't guarantee a full reversal; it only shows the previous structure has broken."
   },
   {
    "q": "How do many react to a CHoCH?",
    "o": [
     "By ignoring it completely",
     "By immediately reversing the position entirely",
     "By maximising exposure in the trend's direction",
     "By becoming more cautious and waiting for confirmation"
    ],
    "e": "Many become more cautious with with-trend positions and wait for a confirming signal."
   },
   {
    "q": "What could further strengthen the suspicion of a reversal after a CHoCH?",
    "o": [
     "A change in the broker's commission",
     "Nothing, it can never be decided",
     "Upcoming macro data releases",
     "A further BOS pointing in the new direction"
    ],
    "e": "A BOS in the new direction after a CHoCH can further strengthen the case for a genuine reversal."
   }
  ]
 },
 "163": {
  "t": "Fair Value Gap (FVG)",
  "s": "The 'gap' the market tends to fill later",
  "cards": [
   {
    "t": "What is a Fair Value Gap?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Fair Value Gap (FVG)</strong> is a \"gap\" formed in a three-candle pattern — when the middle candle moves so forcefully that an unfilled, \"missing\" price range remains between the first and third candles' ranges.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"99.0\" x2=\"118.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"110.6\" width=\"16\" height=\"5.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"17.8\" x2=\"150.0\" y2=\"116.4\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"29.4\" width=\"16\" height=\"81.2\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"12.0\" x2=\"182.0\" y2=\"41.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"23.6\" width=\"16\" height=\"5.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Bullish FVG: the gap left between the 1st candle's top and the 3rd candle's bottom</p>"
   },
   {
    "t": "Why is it called a 'fair value' gap?",
    "b": "<p>The theory says the gap shows price <strong style=\"color:#CC66FF\">moved through a zone too quickly</strong>, leaving an \"inefficiency\" behind — the market tends to come back later and \"fill\" that zone.</p>"
   },
   {
    "t": "How is it used for trading?",
    "b": "<p>Many traders watch the FVG zone as <strong style=\"color:#CC66FF\">potential support/resistance</strong> — when price returns to the gap it often reacts there (bouncing or breaking through) before continuing.</p>"
   },
   {
    "t": "Why is it similar to the gap-fill concept learned earlier?",
    "b": "<p>The FVG is essentially a <strong style=\"color:#CC66FF\">finer, candle-level application of gap-fill theory</strong> — not a full daily price gap, but a small missing zone inside a three-candle pattern.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is a Fair Value Gap?",
    "o": [
     "The gap between the daily open and close",
     "A type of stop-loss level the broker sets automatically",
     "The broker's daily margin, the basis for calculating commission",
     "An unfilled price range formed in a three-candle pattern"
    ],
    "e": "A Fair Value Gap is a gap formed in a three-candle pattern, leaving an unfilled price range."
   },
   {
    "q": "Why is it called a 'fair value' gap?",
    "o": [
     "Because it always guarantees a fair price for every trader",
     "Because the broker pays compensation for it to every affected client",
     "There's no real reason for the name, it got it completely at random",
     "Price moved too fast, leaving an inefficiency behind"
    ],
    "e": "The gap shows price moved through a zone too quickly, which the market tends to fill later."
   },
   {
    "q": "What is the FVG used for in trading?",
    "o": [
     "Forecasting the daily close, no other practical purpose at all",
     "It's watched as potential support/resistance",
     "Calculating the broker's commission, never anything else",
     "Purely aesthetics, it has no other practical function"
    ],
    "e": "Many traders watch the FVG zone as potential support/resistance where price may react on its return."
   },
   {
    "q": "Which earlier concept is the FVG similar to?",
    "o": [
     "The broker's execution model, which is solely about fees",
     "Gap-fill theory, applied at a finer, candle level",
     "The daily loss limit, which is entirely about risk management",
     "Kelly sizing, a formula for how much to stake"
    ],
    "e": "The FVG is a finer application of gap-fill theory within a three-candle pattern."
   },
   {
    "q": "What does the FVG pattern consist of?",
    "o": [
     "A single candle, with no other element in the pattern",
     "Only the daily open and close, with no other candle element",
     "Ten candles, which would be extremely many for this pattern",
     "Three candles, with a gap left between the first and third"
    ],
    "e": "An FVG is a three-candle pattern where a strong middle candle leaves a gap between the first and third."
   }
  ]
 },
 "164": {
  "t": "Liquidity Grab",
  "s": "When price deliberately overshoots a level before reversing",
  "cards": [
   {
    "t": "What is a liquidity grab?",
    "b": "<p>A <strong style=\"color:#CC66FF\">liquidity grab</strong> is the phenomenon/theory where price briefly OVERSHOOTS a clearly visible level (e.g. a previous high/low), triggering the stop-loss and breakout orders placed there, and then suddenly reverses.</p>"
   },
   {
    "t": "Why is it related to the stop-loss hunting learned earlier?",
    "b": "<p>The liquidity grab concept is <strong style=\"color:#CC66FF\">closely related to the theory of stop-loss hunting</strong> — both assume that large players deliberately target levels where orders are concentrated.</p>"
   },
   {
    "t": "Why is it hard to tell apart from a real breakout?",
    "b": "<p>At first a liquidity grab <strong style=\"color:#CC66FF\">looks exactly like a real breakout</strong> — only after the quick, sudden reversal does it become clear it was a trap, not a real continuation.</p>"
   },
   {
    "t": "How do some try to trade it?",
    "b": "<p>Some traders specifically <strong style=\"color:#CC66FF\">wait for the reversal</strong> after a suspicious, sudden level overshoot instead of entering in the breakout's direction — a more advanced, contrarian approach that requires serious experience.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is a liquidity grab?",
    "o": [
     "The phenomenon that stops never trigger in any case",
     "A sudden expansion of liquidity after news",
     "The theory that large players deliberately push price into stop clusters",
     "The way the broker's total daily commission is calculated"
    ],
    "e": "Liquidity-grab theory says large players may push price to where stops are concentrated."
   },
   {
    "q": "Which theory learned earlier is it closely related to?",
    "o": [
     "Dow Theory's definition of a trend",
     "Fibonacci retracement, which is a separate concept",
     "The theory of Fibonacci extensions",
     "The theory of stop-loss hunting"
    ],
    "e": "The liquidity grab concept is closely related to the theory of stop-loss hunting."
   },
   {
    "q": "Why is a liquidity grab hard to tell apart from a real breakout?",
    "o": [
     "At first it looks exactly like a real breakout",
     "Because a real breakout never resembles it and is always easy to spot",
     "It isn't hard, the difference is always immediately clear",
     "Because liquidity grabs never actually happen in practice"
    ],
    "e": "At first a liquidity grab looks exactly like a real breakout."
   },
   {
    "q": "How do some try to trade on liquidity-grab theory?",
    "o": [
     "By never trading any level overshoot at all",
     "By entering in the breakout's direction immediately, without hesitation",
     "By always opening a maximum stake the moment the level is overshot",
     "By waiting for the reversal after a suspicious, sudden overshoot"
    ],
    "e": "Some traders specifically wait for the reversal after a suspicious, sudden overshoot of a level."
   },
   {
    "q": "Why does trading liquidity grabs require serious experience?",
    "o": [
     "Because it's only theoretical and never actually used in practice",
     "It doesn't, it's a simple approach suitable for beginners too",
     "Because success is always guaranteed, with no risk at all",
     "It's a contrarian approach that's hard to distinguish from a real breakout"
    ],
    "e": "Liquidity-grab trading requires serious experience because it's a contrarian approach."
   }
  ]
 },
 "171": {
  "t": "Bollinger Band Width",
  "s": "Band width as a standalone volatility gauge",
  "cards": [
   {
    "t": "What is Bollinger Band Width?",
    "b": "<p><strong style=\"color:#CC66FF\">Bollinger Band Width</strong> measures the distance between the upper and lower Bollinger Bands, displayed as a standalone indicator — so you can track changes in volatility directly, without having to look at price itself.</p>"
   },
   {
    "t": "Why is it useful for identifying a squeeze?",
    "b": "<p>Instead of trying to judge visually how far the Bollinger Bands have narrowed, Band Width <strong style=\"color:#CC66FF\">gives an objective, numerical value</strong> — making it easier to spot when the bands are at a historic low (a squeeze).</p>"
   },
   {
    "t": "How can it be used to anticipate breakouts rather than follow trends?",
    "b": "<p>When Band Width <strong style=\"color:#CC66FF\">drops to a low level</strong> (narrow bands), it's often a precursor to an upcoming, higher-volatility breakout — this indicator specialises in exactly that signal.</p>"
   },
   {
    "t": "Why is it more objective than judging the bands visually?",
    "b": "<p>Because Band Width is a <strong style=\"color:#CC66FF\">concrete number</strong>, it's easier to set objective alert thresholds on it (e.g. \"alert me when Band Width is in the lowest 10% of the past 6 months\") than with the subjective \"this looks narrow enough\".</p>"
   }
  ],
  "qs": [
   {
    "q": "What does Bollinger Band Width measure?",
    "o": [
     "The broker's commission; this indicator is good for nothing else",
     "The distance between the upper and lower Bollinger Bands",
     "The daily opening price, it gives no other information",
     "Daily volume, this indicator has no other function"
    ],
    "e": "Bollinger Band Width measures the distance between the upper and lower Bollinger Bands."
   },
   {
    "q": "Why is Band Width useful for identifying a squeeze?",
    "o": [
     "It gives an objective number, making the bands' minimum easier to spot",
     "Because Band Width never changes, staying a fixed value",
     "Because a squeeze can only be judged visually, never with a number",
     "It isn't, it's a needless indicator for spotting squeezes"
    ],
    "e": "Band Width gives an objective, numerical value that makes squeezes easier to identify."
   },
   {
    "q": "What can it signal when Band Width drops to a low level?",
    "o": [
     "Nothing, just random fluctuation with no meaning",
     "A complete market shutdown on every asset at once",
     "Always an immediate trend reversal in every case",
     "A precursor to an upcoming, higher-volatility breakout"
    ],
    "e": "When Band Width drops low, it's often a precursor to an upcoming, higher-volatility breakout."
   },
   {
    "q": "Why is Band Width more objective than judging the bands visually?",
    "o": [
     "It isn't, it's as subjective as a mere visual estimate",
     "Because visual judgement is always more precise than numerical measurement",
     "Because Band Width always shows the same value for every asset",
     "As a concrete number, objective alert thresholds can be set on it"
    ],
    "e": "As a concrete number, Band Width lets you set objective alert thresholds."
   },
   {
    "q": "Which earlier phenomenon is Bollinger Band Width closely related to?",
    "o": [
     "MACD histogram divergence",
     "The Bollinger Band squeeze learned earlier",
     "The neckline of a head and shoulders pattern",
     "Fibonacci retracement, which remains a separate concept"
    ],
    "e": "Bollinger Band Width is closely related to the Bollinger Band squeeze learned earlier."
   }
  ]
 },
 "172": {
  "t": "The RSI Failure Swing",
  "s": "When the RSI 'contradicts' itself",
  "cards": [
   {
    "t": "What is an RSI Failure Swing?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Failure Swing</strong> is an RSI pattern where the indicator enters the overbought/oversold zone, pulls back slightly, then — without returning to the extreme zone — breaks a previous local high/low, confirming the reversal signal.</p>"
   },
   {
    "t": "Bullish Failure Swing",
    "b": "<p>In a <strong style=\"color:#CC66FF\">bullish failure swing</strong> the RSI drops below the oversold zone (under 30), rises a little, then makes another but HIGHER low (not returning below 30) — confirming that downward momentum is fading.</p>"
   },
   {
    "t": "Why is it a stronger signal than a plain overbought/oversold reading?",
    "b": "<p>A Failure Swing gives <strong style=\"color:#CC66FF\">extra confirmation</strong> compared with a plain \"RSI is oversold\" signal — it shows momentum has actually weakened, not just theoretically \"gone too far\".</p>"
   },
   {
    "t": "Why doesn't it require price divergence?",
    "b": "<p>An important difference from classic divergence: the Failure Swing is <strong style=\"color:#CC66FF\">a pattern purely within the RSI itself</strong>, needing no comparison with price — it can be identified on the RSI chart alone.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is an RSI Failure Swing?",
    "o": [
     "When the RSI rises continuously, without stopping",
     "The mathematical product of RSI and volume, giving a complex formula",
     "A pattern where the RSI breaks a local extreme without returning to the extreme zone",
     "A type of candlestick pattern on the chart closely resembling the Doji"
    ],
    "e": "A Failure Swing is an RSI pattern where the indicator breaks a local extreme without returning to the extreme zone."
   },
   {
    "q": "What characterises a bullish failure swing?",
    "o": [
     "The RSI never reaches the 30 level in any market conditions",
     "The RSI stays below the oversold zone for a long time continuously",
     "The RSI drops below oversold, then makes a higher low without returning there",
     "The RSI and price always move in opposite directions in every case"
    ],
    "e": "In a bullish failure swing the RSI drops below oversold, then makes a higher low."
   },
   {
    "q": "Why is a Failure Swing a stronger signal than a plain overbought/oversold reading?",
    "o": [
     "It shows momentum has actually, measurably weakened",
     "Because the RSI always rises above 100 in such cases",
     "It isn't stronger, it's exactly equivalent in every case",
     "Because the Failure Swing never relates to the trend in any way"
    ],
    "e": "A Failure Swing gives extra confirmation, showing momentum has actually weakened."
   },
   {
    "q": "How does a Failure Swing differ from classic divergence?",
    "o": [
     "Not at all, the two are literally the same in every respect",
     "The Failure Swing only makes sense on weekly charts, never on other timeframes",
     "It's a pattern purely within the RSI, identifiable without comparing price",
     "Divergence never uses the RSI and requires a different indicator"
    ],
    "e": "The Failure Swing is a pattern purely within the RSI that can be identified on its own."
   },
   {
    "q": "What can it mean if the RSI doesn't return to the extreme zone after a pullback?",
    "o": [
     "Fading momentum in that direction",
     "Always an unchanged continuation of the trend, for certain",
     "That the next day will be an officially announced market holiday",
     "That the data provider made an error, signalling a technical problem"
    ],
    "e": "If the RSI doesn't return to the extreme zone, it can signal fading momentum in that direction."
   }
  ]
 },
 "173": {
  "t": "The Three Line Strike Pattern",
  "s": "Four candles, where the last 'erases' the previous three in one move",
  "cards": [
   {
    "t": "What is a Three Line Strike?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Three Line Strike</strong> is a four-candle pattern: three consecutive candles in the same direction (each moving further than the last) are followed by a FOURTH, opposite candle that completely \"wipes out\" all three previous moves.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"102.0\" y1=\"82.9\" x2=\"102.0\" y2=\"121.6\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"94.0\" y=\"89.3\" width=\"16\" height=\"25.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"134.0\" y1=\"50.7\" x2=\"134.0\" y2=\"95.8\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"57.1\" width=\"16\" height=\"32.2\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"12.0\" x2=\"166.0\" y2=\"63.6\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"18.4\" width=\"16\" height=\"38.7\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"198.0\" y1=\"121.6\" x2=\"198.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"190.0\" y=\"12.0\" width=\"16\" height=\"103.1\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Bullish Three Line Strike: 3 green candles, then a big red one returning to the start</p>"
   },
   {
    "t": "Why is this pattern surprising?",
    "b": "<p>Although the fourth candle is <strong style=\"color:#CC66FF\">opposite and apparently bearish</strong> (in a Bullish Three Line Strike), classic theory says the pattern can often signal CONTINUATION of the EARLIER direction (the first three candles), not a reversal.</p>"
   },
   {
    "t": "Why is this pattern disputed?",
    "b": "<p>The Three Line Strike is <strong style=\"color:#CC66FF\">one of the most disputed</strong> candlestick patterns — some traders read it as a continuation signal, others as a reversal, which shows how important your own tested experience is when interpreting patterns.</p>"
   },
   {
    "t": "Why does this lesson matter if the pattern is so disputed?",
    "b": "<p>It's a good example that <strong style=\"color:#CC66FF\">not every named pattern is equally reliable</strong> — always test it yourself (backtesting) before blindly trusting a theory's claims.</p>"
   }
  ],
  "qs": [
   {
    "q": "What does the Three Line Strike pattern consist of?",
    "o": [
     "Two candles of the same height, resembling the Tweezer pattern",
     "Four equal-sized Dojis, each the same shape",
     "Just one candle, with no other element in the pattern",
     "Three candles in one direction, then a fourth candle in the opposite direction"
    ],
    "e": "The Three Line Strike has four candles: three in the same direction followed by a fourth, opposite candle."
   },
   {
    "q": "Why is interpreting the Three Line Strike surprising?",
    "o": [
     "Despite the fourth candle, the pattern can often signal continuation of the earlier direction",
     "Because it always clearly signals a reversal in every case",
     "Because the pattern never actually occurs in real market practice",
     "Because it's only theoretical and traders never use it in practice"
    ],
    "e": "Although the fourth candle suggests a reversal, the pattern can often signal continuation of the earlier direction."
   },
   {
    "q": "Why is the Three Line Strike pattern disputed?",
    "o": [
     "Because the pattern never appears in real markets",
     "It isn't, everyone fully agrees on its interpretation",
     "Some traders read it as continuation, others as reversal",
     "Because it has only one correct reading that everyone knows and accepts"
    ],
    "e": "The Three Line Strike is one of the most disputed patterns because traders interpret it differently."
   },
   {
    "q": "What is the lesson of this disputed pattern?",
    "o": [
     "Every named pattern is equally reliable and can always be followed blindly",
     "Candlestick patterns are never useful and can be safely ignored completely",
     "Not every named pattern is equally reliable; it's worth testing yourself",
     "Chart patterns should never be studied because they're all useless"
    ],
    "e": "The lesson: not every named pattern is equally reliable, so it's worth doing your own testing."
   },
   {
    "q": "Why does your own testing matter for such a disputed pattern?",
    "o": [
     "Because backtesting never gives useful information for any pattern",
     "It doesn't, it's enough to believe any theory uncritically",
     "Because the Three Line Strike always behaves the same in every market",
     "It helps decide objectively which reading prevails more often on your asset"
    ],
    "e": "Your own testing helps decide objectively which reading prevails more often on the asset you trade."
   }
  ]
 },
 "174": {
  "t": "The Failed Cup and Handle",
  "s": "When a promising pattern doesn't deliver after all",
  "cards": [
   {
    "t": "What happens if a Cup and Handle doesn't 'break out'?",
    "b": "<p>Not every <strong style=\"color:#CC66FF\">Cup and Handle pattern</strong> leads to a successful breakout — if, after the handle, price DOESN'T break the cup's rim but falls back into the cup, the pattern becomes invalid.</p>"
   },
   {
    "t": "Why is it important to recognise this in time?",
    "b": "<p>If you <strong style=\"color:#CC66FF\">entered early</strong> at the end of the handle expecting a breakout but it doesn't come, it's important to recognise the failure quickly and exit before the loss grows.</p>"
   },
   {
    "t": "What can signal the likelihood of failure in advance?",
    "b": "<p>If <strong style=\"color:#CC66FF\">volume is suspiciously low</strong> during the handle, or the handle drops unusually deep (not a mild, shallow pullback), that can raise the chance of failure — worth watching before you even enter.</p>"
   },
   {
    "t": "What's the broader lesson for every chart pattern?",
    "b": "<p>No chart pattern is <strong style=\"color:#CC66FF\">100% reliable</strong> — always have a predefined, clear invalidation point where you accept that the expected pattern didn't materialise, and exit.</p>"
   }
  ],
  "qs": [
   {
    "q": "What happens if no breakout follows the Cup and Handle's handle phase?",
    "o": [
     "That can never happen, every pattern always completes in the end",
     "Failure is always impossible for this pattern, success is guaranteed",
     "The pattern can become invalid if price falls back into the cup",
     "The pattern automatically becomes successful anyway, without exception"
    ],
    "e": "If price falls back into the cup after the handle, the Cup and Handle can become invalid."
   },
   {
    "q": "Why is it important to recognise a Cup and Handle failure in time?",
    "o": [
     "If you entered early, quick recognition lets you avoid a bigger loss",
     "Because a failure always brings immediate profit for the trader",
     "It doesn't matter, it always continues later in the original direction",
     "Because a failure can never be recognised in time, it's unpredictable"
    ],
    "e": "If the expected breakout doesn't come, it's important to recognise the failure quickly and exit."
   },
   {
    "q": "What can signal a higher chance of failure in advance?",
    "o": [
     "A perfectly rounded cup shape, which always means success",
     "Nothing can signal it in advance, failure always comes unexpectedly",
     "High volume in the handle phase, which always guarantees a successful breakout",
     "Suspiciously low volume or an unusually deep pullback in the handle"
    ],
    "e": "Suspiciously low volume or a deep pullback in the handle raises the chance of failure."
   },
   {
    "q": "What's the broader lesson about chart pattern failures?",
    "o": [
     "Chart patterns are never worth studying because they're all useless",
     "Only the Cup and Handle can fail, no other pattern ever does",
     "Every chart pattern is 100% reliable and never fails in any case",
     "No pattern is 100% reliable, so an invalidation point is always needed"
    ],
    "e": "No chart pattern is 100% reliable, so you always need a predefined invalidation point."
   },
   {
    "q": "What is the role of an invalidation point?",
    "o": [
     "It guarantees profit in every case, every single time",
     "A predefined point where we accept the pattern didn't materialise",
     "It's always identical to the take-profit level, the same concept",
     "It's just chart decoration with no real meaning in practice"
    ],
    "e": "An invalidation point is a predefined point where we accept the expected pattern didn't materialise."
   }
  ]
 },
 "180": {
  "t": "Andrews' Pitchfork",
  "s": "A dynamic channel tool based on three points",
  "cards": [
   {
    "t": "What is Andrews' Pitchfork?",
    "b": "<p><strong style=\"color:#CC66FF\">Andrews' Pitchfork</strong> is a tool based on three points (typically one high and two lows, or vice versa) that draws a median line and two outer lines parallel to it, forming a channel-like structure.</p>"
   },
   {
    "t": "How do you choose the three points?",
    "b": "<p>Traders typically pick a <strong style=\"color:#CC66FF\">significant high or low</strong>, then the two alternating local extremes that follow it — these form the three prongs of the \"pitchfork\".</p>"
   },
   {
    "t": "What is the median line used for?",
    "b": "<p>The <strong style=\"color:#CC66FF\">median line</strong> often behaves as a dynamic equilibrium level — price tends to \"gravitate back\" to it before continuing in either direction within the channel.</p>"
   },
   {
    "t": "Why is this tool subjective too?",
    "b": "<p>Like many other analysis tools, <strong style=\"color:#CC66FF\">choosing Andrews' Pitchfork's three points is subjective</strong> — different traders may pick different points, leading to different channel lines.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is Andrews' Pitchfork?",
    "o": [
     "The cap on maximum allowed daily position size",
     "The broker's customer service daily opening hours",
     "A technical indicator for volume",
     "A three-point tool that draws channel lines"
    ],
    "e": "Andrews' Pitchfork is a three-point tool that draws a median line and two parallel outer lines."
   },
   {
    "q": "How are the three points chosen?",
    "o": [
     "At random",
     "A significant high/low, then two alternating extremes",
     "Only the highest and lowest price",
     "Only the day's first three candles"
    ],
    "e": "Pick a significant extreme, then the two alternating local extremes that follow it."
   },
   {
    "q": "What can the median line be used for?",
    "o": [
     "Nothing, it's just decoration",
     "As a fixed target where you must always close",
     "As a dynamic equilibrium level that price may return to",
     "Only for measuring volume"
    ],
    "e": "The median line can act as a dynamic equilibrium level that price tends to return to."
   },
   {
    "q": "Why is this tool subjective?",
    "o": [
     "Because it can never be applied in a real market",
     "Because there's only one correct method",
     "It isn't, it's always unambiguous",
     "The choice of the three points can differ between traders"
    ],
    "e": "Choosing the three points is subjective; different traders may choose different points."
   },
   {
    "q": "What structure does it form?",
    "o": [
     "Only dots, with no lines",
     "A single straight line",
     "A circle",
     "A channel-like structure with a median line"
    ],
    "e": "The tool forms a channel-like structure with a median line and two parallel outer lines."
   }
  ]
 },
 "181": {
  "t": "Fibonacci Time Zones",
  "s": "When you project TIME forward, not price",
  "cards": [
   {
    "t": "What is the concept of Fibonacci Time Zones?",
    "b": "<p><strong style=\"color:#CC66FF\">Fibonacci Time Zones</strong> apply the classic Fibonacci ratios NOT to price but to TIME — drawing vertical lines based on the Fibonacci sequence (1, 2, 3, 5, 8, 13...) counted from a starting point.</p>"
   },
   {
    "t": "What does this theory assume?",
    "b": "<p>The theory says significant market <strong style=\"color:#CC66FF\">turning points tend to fall</strong> on these Fibonacci-based times — it tries to predict TIMING, not price level.</p>"
   },
   {
    "t": "Why is this tool especially speculative?",
    "b": "<p>The Time Zones concept is <strong style=\"color:#CC66FF\">even more speculative than the other Fibonacci tools</strong> — less objective evidence supports it, and many experienced traders are sceptical of its effectiveness.</p>"
   },
   {
    "t": "Why is it still worth knowing?",
    "b": "<p>Even if you don't use it actively, it's useful <strong style=\"color:#CC66FF\">to know the concept exists</strong> — if others refer to it, you'll know what they mean and can decide for yourself, critically, how much to trust it.</p>"
   }
  ],
  "qs": [
   {
    "q": "What does Fibonacci Time Zones theory apply the Fibonacci ratios to?",
    "o": [
     "Only to volume; the method can't be applied to any other factor",
     "To price levels, as with classic Fibonacci in every other case",
     "Only to the broker's commission, never to any other financial measure",
     "To time, drawing vertical lines counted from a starting point"
    ],
    "e": "Fibonacci Time Zones apply the Fibonacci ratios to time, drawing vertical lines."
   },
   {
    "q": "What does Fibonacci Time Zones theory assume?",
    "o": [
     "That price level never matters, only time counts in every analysis",
     "That volume is always the same every day, regardless of conditions",
     "That significant turning points tend to fall on Fibonacci-based times",
     "That the market never turns at any time, without exception"
    ],
    "e": "The theory assumes significant turning points tend to fall on Fibonacci-based times."
   },
   {
    "q": "Why is this tool considered especially speculative?",
    "o": [
     "Because the law requires everyone to use this method",
     "It isn't, it's the most reliable of all tools compared with any other",
     "Because it's always 100% accurate, every single time",
     "Less objective evidence supports it, and many traders are sceptical"
    ],
    "e": "The Fibonacci Time Zones concept is especially speculative, with little objective evidence behind it."
   },
   {
    "q": "Why is it worth knowing this concept even if you don't use it actively?",
    "o": [
     "It's useful to know it exists, so you can judge it when others refer to it",
     "Because it's the only timing method that works, no alternative exists",
     "There's no point knowing it at all, it would be completely needless knowledge",
     "Because every trader is required to use this method actively"
    ],
    "e": "It's useful to know the concept so you can form your own judgement when others refer to it."
   },
   {
    "q": "How do Fibonacci Time Zones fundamentally differ from classic Fibonacci retracement?",
    "o": [
     "Time zones only apply on weekly charts, never on other timeframes",
     "Retracement only works for cryptocurrencies, never other asset classes",
     "One focuses on price level, the other on time",
     "They don't differ at all, they're exactly the same in every respect"
    ],
    "e": "The main difference: classic retracement focuses on price level, Time Zones on time."
   }
  ]
 },
 "182": {
  "t": "The Ichimoku Kumo Twist",
  "s": "When the cloud itself signals a reversal",
  "cards": [
   {
    "t": "What is a Kumo Twist?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Kumo Twist</strong> occurs in the Ichimoku system when the two lines forming the cloud (Senkou Span A and B) SWAP places — the cloud's colour flips.</p>"
   },
   {
    "t": "What does it signal looking ahead?",
    "b": "<p>Because the Ichimoku cloud is <strong style=\"color:#CC66FF\">plotted forward</strong> on the chart (it \"looks\" into the future), an upcoming Kumo Twist can signal in advance that market sentiment may change by the time price gets there.</p>"
   },
   {
    "t": "Why is this \"forward-looking\" character interesting?",
    "b": "<p>Most indicators calculate only from PAST data and signal after the fact — the Ichimoku cloud <strong style=\"color:#CC66FF\">unusually projects</strong> its own future state too, which makes this tool unique.</p>"
   },
   {
    "t": "Why isn't a Kumo Twist enough on its own for a decision?",
    "b": "<p>As with every forward-looking tool, a Kumo Twist is only <strong style=\"color:#CC66FF\">one possible signal</strong>, worth combining with other real-time confirmation (e.g. actual price movement, volume) before basing a decision on it alone.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is a Kumo Twist?",
    "o": [
     "A monthly summary of fees the broker charged",
     "When price breaks above the cloud",
     "When price breaks through the cloud from above or below",
     "When the two lines forming the cloud swap places, flipping its colour"
    ],
    "e": "A Kumo Twist happens when the two cloud lines swap places, flipping the cloud's colour."
   },
   {
    "q": "What can an upcoming Kumo Twist signal in advance?",
    "o": [
     "Always an immediate, present trend reversal on today's session",
     "A drop in daily volume, guaranteed in every case",
     "Nothing, it's just a meaningless coincidence on the chart",
     "That market sentiment may change by the time price gets there"
    ],
    "e": "Because the cloud is plotted forward, a Kumo Twist can signal a future change in sentiment."
   },
   {
    "q": "Why is the Ichimoku cloud unique in this respect?",
    "o": [
     "It isn't, every indicator always works exactly the same way",
     "Most indicators calculate from the past; this one also shows its future state",
     "Because it calculates only from future data and ignores the past entirely",
     "Because Ichimoku never uses past data in any calculation"
    ],
    "e": "Most indicators calculate only from the past, while the Ichimoku cloud also shows its own future state."
   },
   {
    "q": "Why isn't a Kumo Twist enough on its own for a decision?",
    "o": [
     "Because a Kumo Twist never gives the trader useful information",
     "It is enough, nothing else is needed for the decision",
     "It's just one possible signal; real-time confirmation is needed too",
     "Because a Kumo Twist always means a guaranteed, immediate reversal"
    ],
    "e": "A Kumo Twist is just one possible signal, worth combining with other real-time confirmation."
   },
   {
    "q": "Which two lines swapping causes a Kumo Twist?",
    "o": [
     "The upper and lower Bollinger Bands crossing each other",
     "The Tenkan-sen and Kijun-sen lines crossing each other",
     "The Senkou Span A and Senkou Span B lines",
     "Only the Chikou Span's own standalone movement on the chart"
    ],
    "e": "A Kumo Twist is caused by the Senkou Span A and B lines, which form the cloud, swapping places."
   }
  ]
 },
 "183": {
  "t": "Signs of Trend Exhaustion — A Summary",
  "s": "When several signals learned earlier warn together",
  "cards": [
   {
    "t": "Why is this synthesis lesson useful?",
    "b": "<p>So far you've seen many signals learned SEPARATELY (falling volume, divergence, rejection wicks, climax) — this lesson <strong style=\"color:#CC66FF\">brings them together</strong> so you can see how they confirm each other when identifying trend exhaustion.</p>"
   },
   {
    "t": "Signal 1: falling volume as the trend continues",
    "b": "<p>If a trend continues but <strong style=\"color:#CC66FF\">volume gradually falls</strong>, that can point to weakening underlying conviction (the volume analysis learned earlier).</p>"
   },
   {
    "t": "Signal 2: divergence on indicators",
    "b": "<p>If price makes a new high/low but <strong style=\"color:#CC66FF\">the RSI, MACD or MFI doesn't follow</strong> (divergence), that too can signal fading momentum.</p>"
   },
   {
    "t": "Signals 3–4: rejection wicks and climax",
    "b": "<p>A <strong style=\"color:#CC66FF\">long rejection wick or a volume climax</strong> at the end of a trend can further strengthen the suspicion of exhaustion — the MORE such signals coincide, the more reliable the signal (confluence).</p>"
   }
  ],
  "qs": [
   {
    "q": "Why is this synthesis lesson useful after what you've learned?",
    "o": [
     "Because it's only theoretical, with no practical use in trading at all",
     "It brings together signals learned earlier to show how they confirm each other",
     "Because it overrides all previous lessons, invalidating their content",
     "Because it introduces only completely new, previously unseen concepts"
    ],
    "e": "This lesson brings together signals learned earlier to show how they confirm each other."
   },
   {
    "q": "What kind of trend-exhaustion signal is falling volume while price still moves in the original direction?",
    "o": [
     "None, volume is never a relevant factor in trend analysis",
     "Always an immediate continuation of the trend, for certain",
     "Fewer and fewer participants support the trend; conviction is weakening",
     "Strengthening underlying conviction in the trend's direction"
    ],
    "e": "Falling volume in a continuing trend can point to weakening underlying conviction."
   },
   {
    "q": "On which indicators can we look for divergence as a sign of trend exhaustion?",
    "o": [
     "Only the market's opening hours, no other data worth considering",
     "Only the broker's commission, no other financial measure worth checking",
     "Only the daily opening price, no other indicator worth examining",
     "RSI, MACD or MFI"
    ],
    "e": "As a sign of trend exhaustion, look for divergence on the RSI, MACD or MFI."
   },
   {
    "q": "Which two phenomena learned earlier can further strengthen the suspicion of exhaustion?",
    "o": [
     "Only the types of market participants, nothing else worth examining",
     "Rejection wicks and volume climax",
     "Only the daily economic calendar, no other factor is relevant here",
     "Only the broker's fee structure, nothing else affects exhaustion"
    ],
    "e": "A long rejection wick or a volume climax can further strengthen the suspicion of exhaustion."
   },
   {
    "q": "What principle links these signals for more reliable identification?",
    "o": [
     "The signals always contradict each other and never confirm one another",
     "The more signals coincide, the more reliable the exhaustion signal",
     "Only the latest signal counts, the rest are completely irrelevant",
     "One signal is enough, the rest would be completely redundant"
    ],
    "e": "The principle is confluence: the more signals coincide, the more reliable the exhaustion signal."
   }
  ]
 },
 "184": {
  "t": "Ranking Candlestick Patterns by Reliability",
  "s": "Not every pattern is equal — which ones deserve more attention?",
  "cards": [
   {
    "t": "Why isn't every candlestick pattern equally reliable?",
    "b": "<p>The many candlestick patterns learned earlier (Doji, Engulfing, Hammer, Harami, Marubozu, etc.) give <strong style=\"color:#CC66FF\">signals of different strength</strong> — some are strong enough on their own, others only useful as supplementary confirmation.</p>"
   },
   {
    "t": "Patterns that typically give stronger signals",
    "b": "<p>The <strong style=\"color:#CC66FF\">Engulfing, Three White Soldiers/Black Crows and Kicker</strong> patterns typically give stronger signals worth noting on their own, because they're made of clear, large-bodied candles.</p>"
   },
   {
    "t": "Patterns that typically give weaker, supplementary signals",
    "b": "<p>The <strong style=\"color:#CC66FF\">Doji and Harami</strong> count as weaker signals on their own — they show indecision rather than direction, and need confirmation (the next candle, volume) before you take them seriously.</p>"
   },
   {
    "t": "Why does context still matter more than the ranking?",
    "b": "<p>Although there's a kind of \"strength order\", <strong style=\"color:#CC66FF\">context (where it appears in the trend, what volume is like) can always override</strong> it — a \"weaker\" pattern in a strong context can be more reliable than a \"stronger\" one in a poor context.</p>"
   }
  ],
  "qs": [
   {
    "q": "Why isn't every candlestick pattern equally reliable?",
    "o": [
     "Because candlestick patterns are never reliable in any trading situation",
     "They give signals of different strength; some are strong on their own, some aren't",
     "Every one gives exactly the same strength of signal in every case",
     "Because only one pattern really exists, the others are theoretical constructs"
    ],
    "e": "Different candlestick patterns give signals of different strength; some are strong alone, some supplementary."
   },
   {
    "q": "Which patterns typically give stronger signals worth noting on their own?",
    "o": [
     "No pattern gives a strong signal alone; everything always needs confirmation",
     "Engulfing, Three White Soldiers/Black Crows, Kicker",
     "Only the Marubozu on its own, no other pattern ever gives a strong signal alone",
     "Doji and Harami, both of which give weak, indecisive signals on their own"
    ],
    "e": "Engulfing, Three White Soldiers/Black Crows and Kicker typically give stronger signals."
   },
   {
    "q": "Which patterns typically count as weaker signals?",
    "o": [
     "Marubozu, always the strongest signal of all patterns",
     "Three White Soldiers, which always gives a strong, clear signal on its own",
     "Engulfing and Kicker, both strong signals sufficient on their own",
     "Doji and Harami"
    ],
    "e": "The Doji and Harami count as weaker signals on their own because they show indecision."
   },
   {
    "q": "Why does context matter more than the bare strength ranking?",
    "o": [
     "Context can override the ranking; a weaker pattern in good context can be more reliable",
     "Because every pattern is always equally strong, regardless of trend position",
     "Because a candle's surroundings are always irrelevant",
     "It doesn't, only the ranking ever counts, without exception"
    ],
    "e": "Context can override the general strength ranking; a weaker pattern can be more reliable in good context."
   },
   {
    "q": "What do weaker-signal patterns like the Doji typically need?",
    "o": [
     "Only the broker's approval, no other confirmation needed at all",
     "Confirmation before we take them seriously in a trading decision",
     "Always an immediate, full-stake entry without deliberation",
     "No extra confirmation at all, they're sufficient on their own in every case"
    ],
    "e": "Weaker-signal patterns like the Doji need confirmation before we take their signal seriously."
   }
  ]
 }
});

// ---- Part 8: lessons 191–220 ----
Object.assign(window.LESSONS_EN, {
 "191": {
  "t": "The Rectangle Pattern",
  "s": "The classic consolidation between two horizontal lines",
  "cards": [
   {
    "t": "What is the Rectangle pattern?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Rectangle</strong> is a consolidation pattern where price moves back and forth between two PARALLEL, HORIZONTAL lines (an upper resistance and a lower support).</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"70.0\" y1=\"12.0\" x2=\"70.0\" y2=\"110.2\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"62.0\" y=\"38.8\" width=\"16\" height=\"62.5\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"102.0\" y1=\"12.0\" x2=\"102.0\" y2=\"110.2\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"94.0\" y=\"38.8\" width=\"16\" height=\"53.5\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"134.0\" y1=\"20.9\" x2=\"134.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"56.6\" width=\"16\" height=\"35.7\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"12.0\" x2=\"166.0\" y2=\"110.2\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"56.6\" width=\"16\" height=\"26.8\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"198.0\" y1=\"20.9\" x2=\"198.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"190.0\" y=\"65.5\" width=\"16\" height=\"17.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"230.0\" y1=\"12.0\" x2=\"230.0\" y2=\"110.2\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"222.0\" y=\"65.5\" width=\"16\" height=\"8.9\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Rectangle: sideways movement between horizontal upper resistance and lower support</p>"
   },
   {
    "t": "How does it differ from the channel learned earlier?",
    "b": "<p>While a classic <strong style=\"color:#CC66FF\">channel</strong> can also slope (up/down), the Rectangle consists specifically of HORIZONTAL lines — meaning a purely sideways, directionless consolidation.</p>"
   },
   {
    "t": "How do traders trade inside a Rectangle?",
    "b": "<p>As with channel trading, many <strong style=\"color:#CC66FF\">buy at the lower line and sell/short at the upper</strong> — while the Rectangle stays valid, this gives a predictable, repeating pattern.</p>"
   },
   {
    "t": "What can a Rectangle breakout signal?",
    "b": "<p>A convincing <strong style=\"color:#CC66FF\">breakout (in either direction)</strong> from a Rectangle can often signal the start of a significant, continuing move — the longer the consolidation lasted, the bigger the post-breakout move may be.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Rectangle pattern?",
    "o": [
     "Two sloping, intersecting lines that never stay parallel",
     "Just one horizontal line, with no other element in the pattern",
     "A continuously rising trend that never pauses at any point",
     "Sideways movement between two parallel, horizontal lines"
    ],
    "e": "The Rectangle is a consolidation pattern where price moves between two parallel, horizontal lines."
   },
   {
    "q": "How does the Rectangle differ from a classic channel?",
    "o": [
     "No meaningful difference, the two are exactly the same",
     "A Rectangle is always larger than a channel",
     "A channel never contains horizontal lines in any case",
     "A channel can slope; a Rectangle consists specifically of horizontal lines"
    ],
    "e": "A channel can also slope, while a Rectangle consists specifically of horizontal lines."
   },
   {
    "q": "How do traders typically trade inside a Rectangle?",
    "o": [
     "Always waiting for the breakout, never trading inside it",
     "Buying at the bottom of the box, selling or shorting at the top",
     "They never trade inside a Rectangle, always waiting for the breakout",
     "Always entering only in the middle of the Rectangle, never elsewhere"
    ],
    "e": "Many traders buy at the lower line and sell or go short at the upper line."
   },
   {
    "q": "What can a breakout after a long-lasting Rectangle signal?",
    "o": [
     "A significant, continuing move — the longer the consolidation, the bigger it can be",
     "Nothing, a breakout never says anything about future movement",
     "Always a weak, insignificant move in every case",
     "Always an immediate return into the Rectangle, without exception"
    ],
    "e": "A breakout after a long Rectangle can signal a significant, continuing move."
   }
  ]
 },
 "192": {
  "t": "The ATR Trailing Stop Technique",
  "s": "A practical, volatility-adjusted dynamic stop",
  "cards": [
   {
    "t": "How does ATR combine with the trailing stop concept?",
    "b": "<p>The <strong style=\"color:#CC66FF\">ATR Trailing Stop</strong> is a practical technique where you set the stop-loss distance not as a fixed dollar amount or percentage but as a <strong style=\"color:#CC66FF\">multiple of ATR (Average True Range)</strong> (e.g. 2x ATR).</p>"
   },
   {
    "t": "Why is it better than a fixed-distance trailing stop?",
    "b": "<p>A fixed-distance trailing stop <strong style=\"color:#CC66FF\">doesn't adapt to market conditions</strong> — in a volatile market it may be too tight (early stop-out), in a calm market too wide (too much profit given back). The ATR-based stop adapts automatically.</p>"
   },
   {
    "t": "How does the ATR Trailing Stop move in practice?",
    "b": "<p>As price <strong style=\"color:#CC66FF\">moves in your favour</strong>, the stop follows, always staying an ATR multiple away from the current price — if volatility rises meanwhile, the stop automatically moves further away.</p>"
   },
   {
    "t": "Which ATR multiplier should you choose?",
    "b": "<p>There's no single \"correct\" multiplier — <strong style=\"color:#CC66FF\">2–3x ATR</strong> is a common starting point, but fine-tune it to your strategy, asset and risk tolerance through backtesting.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the essence of the ATR Trailing Stop?",
    "o": [
     "The stop never moves, however price develops in the market",
     "The stop distance is set as a multiple of ATR",
     "The stop always closes immediately, at the moment of opening",
     "The stop distance is always set as a fixed dollar amount"
    ],
    "e": "The ATR Trailing Stop sets the stop-loss distance as a multiple of ATR (volatility)."
   },
   {
    "q": "Why is an ATR-based trailing stop better than a fixed-distance one?",
    "o": [
     "It isn't, a fixed distance is always just as effective",
     "It adapts automatically to market volatility",
     "Because a fixed-distance stop never works in any market situation",
     "Because an ATR-based stop is always cheaper than a fixed distance"
    ],
    "e": "The ATR-based stop adapts automatically to market volatility."
   },
   {
    "q": "How does the ATR Trailing Stop move in practice?",
    "o": [
     "It always returns to the initial level each day, regardless of the market",
     "It never moves; once set it stays fixed for the whole trade",
     "It only changes randomly, with no pattern or logic",
     "It moves with the price, always staying the current ATR multiple away"
    ],
    "e": "The ATR Trailing Stop moves with price, staying the current ATR multiple away."
   },
   {
    "q": "Which ATR multiplier is a common starting point?",
    "o": [
     "0.1x ATR, giving an extremely tight stop distance",
     "2–3x ATR",
     "100x ATR, giving an extremely wide distance in practice",
     "No multiplier, just the raw ATR value with no modification"
    ],
    "e": "2–3x ATR is a common starting point when setting an ATR Trailing Stop."
   },
   {
    "q": "How should you find the ATR multiplier that suits your strategy?",
    "o": [
     "Picking a number at random, with no analysis at all",
     "Through backtesting, tailored to your asset and risk tolerance",
     "Always choosing the highest possible multiplier, without risk",
     "The default multiplier must never be changed in any case"
    ],
    "e": "Find the multiplier that suits your strategy through backtesting, tailored to your asset."
   }
  ]
 },
 "193": {
  "t": "Value Area and Point of Control in Depth",
  "s": "The two most important reference points of the Volume Profile",
  "cards": [
   {
    "t": "What is the Value Area?",
    "b": "<p>Within the Volume Profile learned earlier, the <strong style=\"color:#CC66FF\">Value Area</strong> is the zone where about 70% of trading volume concentrated — the price's \"accepted\", most actively traded range.</p>"
   },
   {
    "t": "Value Area High (VAH) and Value Area Low (VAL)",
    "b": "<p>The Value Area's upper boundary is the <strong style=\"color:#CC66FF\">VAH (Value Area High)</strong>, its lower boundary the <strong style=\"color:#CC66FF\">VAL (Value Area Low)</strong> — these often act as important intraday support/resistance levels.</p>"
   },
   {
    "t": "How are VAH/VAL levels used for trading?",
    "b": "<p>If price opens ABOVE the Value Area, many watch whether it <strong style=\"color:#CC66FF\">comes back to the VAH</strong> (as support) — if it opens BELOW, they watch for a return to the VAL (as resistance).</p>"
   },
   {
    "t": "Why does the POC (Point of Control) matter alongside them?",
    "b": "<p>The <strong style=\"color:#CC66FF\">POC</strong> learned earlier (the single highest-volume price level) sits in or near the \"middle\" of the Value Area — a return towards the POC is one of the strongest, most-watched magnetic effects intraday.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the Value Area?",
    "o": [
     "The average of the day's high and low, with no other data",
     "The official trading band set by the broker, which is always fixed",
     "The zone where about 70% of volume concentrated",
     "A fixed band width valid for every asset, unchanging in size"
    ],
    "e": "The Value Area is the zone within the Volume Profile where about 70% of volume concentrated."
   },
   {
    "q": "What does VAH (Value Area High) mark?",
    "o": [
     "The Value Area's lower boundary, with no other function",
     "The most common trade size, which relates to another measure",
     "The Value Area's upper boundary",
     "The daily opening price, it marks no other data"
    ],
    "e": "The VAH marks the Value Area's upper boundary, which often acts as an important intraday resistance."
   },
   {
    "q": "What does VAL (Value Area Low) mark?",
    "o": [
     "The broker's minimum stake size, which belongs to another topic",
     "The daily close, this measure marks no other data",
     "The Value Area's lower boundary",
     "The Value Area's upper boundary, which is actually the VAH's role"
    ],
    "e": "The VAL marks the Value Area's lower boundary, which often acts as an important intraday support."
   },
   {
    "q": "What do many watch if price opens above the Value Area?",
    "o": [
     "The broker's commission change that day, which is an unrelated topic",
     "Only the close; nothing else is worth watching in this situation",
     "Whether it returns to the VAL, which relates less to the upper boundary",
     "Whether it returns to the VAH, as support"
    ],
    "e": "If price opens above the Value Area, many watch whether it returns to the VAH, which can then act as support."
   },
   {
    "q": "Where is the POC typically located within the Value Area?",
    "o": [
     "Always at the very edge of the Value Area, outside it, never elsewhere",
     "Only at the day's lowest price, never in any other position",
     "In the pre-market session, which relates to another period",
     "In or near the middle of the Value Area"
    ],
    "e": "The POC is typically located in or near the middle of the Value Area."
   }
  ]
 },
 "194": {
  "t": "The Bump and Run Pattern",
  "s": "A lesser-known but noteworthy reversal pattern",
  "cards": [
   {
    "t": "What is the Bump and Run Reversal?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Bump and Run Reversal</strong> is a three-phase pattern: a \"lead-in phase\" (normal trend), a \"bump phase\" (an excessively accelerating, speculative rise/fall), then a \"run phase\" (a sharp reversal and fast decline/rise).</p>"
   },
   {
    "t": "Why is it dangerous not to recognise the \"bump\" phase?",
    "b": "<p>During the bump phase price moves at an <strong style=\"color:#CC66FF\">unsustainable speed</strong> — if you mistake it for a \"strong trend\" and bet on the momentum continuing, you can easily get trapped near the top/bottom before the run phase begins.</p>"
   },
   {
    "t": "How can the bump phase be recognised?",
    "b": "<p>The bump phase is typically signalled by <strong style=\"color:#CC66FF\">ever-increasing distance from the normal trendline</strong> — the price's slope visibly, strikingly steepens compared with the earlier, \"normal\" trend.</p>"
   },
   {
    "t": "Why does it resemble the parabolic moves learned earlier?",
    "b": "<p>The bump phase concept is <strong style=\"color:#CC66FF\">closely related</strong> to the parabolic, FOMO-driven moves learned earlier — both describe the pattern of unsustainable acceleration followed by a sharp correction.</p>"
   }
  ],
  "qs": [
   {
    "q": "What does the Bump and Run Reversal pattern consist of?",
    "o": [
     "Just one phase, with no separate segments in the pattern",
     "A lead-in phase, a 'bump' phase, then a 'run' phase",
     "Five equal-length segments, each of equal importance",
     "Two identical phases, both of the same length"
    ],
    "e": "The Bump and Run Reversal has three phases: lead-in, bump, then run."
   },
   {
    "q": "Why is it dangerous to mistake the 'bump' phase for a strong trend?",
    "o": [
     "It isn't, it's always safe to follow the trend in such a situation",
     "Because the bump phase always continues forever, without stopping",
     "You can easily get trapped near the top/bottom before the run phase starts",
     "Because the bump phase never actually occurs in real market practice"
    ],
    "e": "If you mistake the bump phase for a strong trend, you can easily get trapped near the top."
   },
   {
    "q": "How is the bump phase typically recognised?",
    "o": [
     "Only by falling volume; the pattern can't be identified by any other sign",
     "By ever-greater distance from the normal trendline, with a striking slope",
     "By always slowing, flattening movement that signals a weakening trend",
     "It can never be recognised in advance; it always comes completely unexpectedly"
    ],
    "e": "The bump phase is typically signalled by ever-greater distance from the normal trendline."
   },
   {
    "q": "Which phenomenon learned earlier is the bump phase closely related to?",
    "o": [
     "The slow accumulation phase",
     "The broker's execution model, which concerns another topic entirely",
     "Parabolic, FOMO-driven moves",
     "The slow, gradual phase of quiet accumulation"
    ],
    "e": "The bump phase is closely related to the parabolic, FOMO-driven moves learned earlier."
   },
   {
    "q": "What characterises the 'run' phase in the Bump and Run Reversal?",
    "o": [
     "A slow, gradual continuation in the original direction, without stopping",
     "The trend ending completely with no movement, meaning stagnation",
     "A sharp, fast reversal and decline/rise",
     "A gradual, slow decline in volume, which relates to another phenomenon"
    ],
    "e": "The run phase means a sharp, fast reversal and decline after the unsustainable bump phase."
   }
  ]
 },
 "201": {
  "t": "Doji Variants",
  "s": "Long-legged, Dragonfly and Gravestone — not every Doji is the same",
  "cards": [
   {
    "t": "What is a Long-Legged Doji?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Long-Legged Doji</strong> is a Doji with EXTREMELY LONG wicks in both directions — signalling extreme indecision and volatility, where buyers and sellers both pushed hard but neither could gain a lasting edge.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"66.8\" width=\"16\" height=\"3.2\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Long-Legged Doji: extremely long wicks in both directions</p>"
   },
   {
    "t": "What is a Dragonfly Doji?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Dragonfly Doji</strong> is a Doji with a long LOWER wick but practically no upper wick — price fell deep, then bounced back strongly near the open/close, readable as a bullish signal at the end of a downtrend.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"17.5\" width=\"16\" height=\"2.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Dragonfly Doji: long lower wick, no upper wick</p>"
   },
   {
    "t": "What is a Gravestone Doji?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Gravestone Doji</strong> is its mirror image: a long UPPER wick with no lower wick — price rose high, then fell back near the open/close, a bearish signal at the end of an uptrend.</p>"
   },
   {
    "t": "Why tell these apart from a plain Doji?",
    "b": "<p>While a \"plain\" Doji signals <strong style=\"color:#CC66FF\">symmetrical indecision</strong>, the Dragonfly and Gravestone variants give a more specific, DIRECTIONAL signal — it's worth learning to distinguish them by where the wick sits.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises a Long-Legged Doji?",
    "o": [
     "It has no wicks at all, only the body is visible",
     "Only an upper wick, no lower one, giving an asymmetric shape",
     "Extremely long wicks in both directions",
     "Only a lower wick, no upper one, also giving an asymmetric shape"
    ],
    "e": "A Long-Legged Doji has extremely long wicks in both directions, signalling extreme indecision."
   },
   {
    "q": "What does a Dragonfly Doji signal at the end of a downtrend?",
    "o": [
     "Always an immediate, extreme fall that guarantees the trend continues",
     "The fall continuing with new lows after the doji",
     "A bullish reversal, since price fell deep then bounced back strongly",
     "Bearish continuation, meaning the downward move carries on"
    ],
    "e": "A Dragonfly Doji at the end of a downtrend can signal a bullish reversal, since price bounced back strongly."
   },
   {
    "q": "What characterises a Gravestone Doji?",
    "o": [
     "A long lower wick with no upper one, resembling the Dragonfly",
     "It has no body or wick at all, only a dot on the chart",
     "A long upper wick with no lower wick",
     "Equal-length wicks on both sides, giving a symmetrical shape"
    ],
    "e": "A Gravestone Doji has a long upper wick and no lower wick, as a bearish signal."
   },
   {
    "q": "Why distinguish the Dragonfly/Gravestone Doji from a plain Doji?",
    "o": [
     "The Dragonfly/Gravestone gives a more specific, directional signal",
     "Because only the Dragonfly and Gravestone actually exist in trading",
     "Because the plain Doji never actually occurs in real market practice",
     "It doesn't matter, they all mean the same in every case"
    ],
    "e": "The Dragonfly/Gravestone gives a more specific, directional signal than the symmetrical plain Doji."
   },
   {
    "q": "Look at this candle: long lower wick, no upper wick — which pattern is it?",
    "o": [
     "Long-Legged Doji, which has long wicks on both sides",
     "Dragonfly Doji",
     "Not a Doji pattern, but a completely different candle formation",
     "Gravestone Doji, which focuses mainly on the upper wick"
    ],
    "e": "A long lower wick with no upper wick is the hallmark of the Dragonfly Doji, a bullish signal."
   }
  ]
 },
 "202": {
  "t": "The Fibonacci Fan",
  "s": "Sloping lines based on Fibonacci ratios",
  "cards": [
   {
    "t": "What is the Fibonacci Fan?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Fibonacci Fan</strong> is a lesser-known Fibonacci tool that draws SLOPING lines according to Fibonacci ratios, based on a significant high/low and a trendline, forming a fan shape.</p>"
   },
   {
    "t": "How does it differ from the classic retracement?",
    "b": "<p>While the classic Fibonacci retracement gives <strong style=\"color:#CC66FF\">horizontal levels</strong>, the Fibonacci Fan draws SLOPING lines following the trend's direction — which in theory may fit a slanted trend better.</p>"
   },
   {
    "t": "Why is this tool less popular?",
    "b": "<p>The Fibonacci Fan is <strong style=\"color:#CC66FF\">less widespread and less tested</strong> than the classic retracement or extension — many traders are sceptical of its effectiveness, partly because it's less well known.</p>"
   },
   {
    "t": "Why is it still worth knowing about?",
    "b": "<p>As with Fibonacci Time Zones, it's useful <strong style=\"color:#CC66FF\">to know it exists</strong> — if you meet it in an analysis you'll understand it, but in your own trading test it thoroughly before trusting it.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the Fibonacci Fan?",
    "o": [
     "A technical indicator for measuring volume, with no other function",
     "A Fibonacci tool drawing sloping lines from a high/low and a trendline",
     "The name of the broker's commission, which belongs to another topic",
     "A cooling device on the server that helps the platform run"
    ],
    "e": "The Fibonacci Fan draws sloping lines based on a high/low and a trendline."
   },
   {
    "q": "How does the Fibonacci Fan differ from the classic retracement?",
    "o": [
     "The Fan is always more accurate than the retracement in every case",
     "The retracement only works for cryptocurrencies, never other assets",
     "There's no meaningful difference, they're practically identical",
     "The retracement draws horizontal levels, the Fan sloping lines"
    ],
    "e": "The retracement draws horizontal levels, the Fan sloping, trend-following lines."
   },
   {
    "q": "Why is the Fibonacci Fan less popular than other Fibonacci tools?",
    "o": [
     "It's more popular than any other Fibonacci tool for every trader",
     "Because the law restricts its use equally in every jurisdiction",
     "Because it's only available on paid platforms, nowhere else",
     "It's less widespread and tested, and many traders are sceptical of it"
    ],
    "e": "The Fibonacci Fan is less widespread and tested, so many traders are sceptical of it."
   },
   {
    "q": "Why is it worth knowing the Fibonacci Fan concept even if you don't use it actively?",
    "o": [
     "Because every trader without exception is required to use it actively",
     "It's useful to know it exists if you meet it in others' analysis",
     "Because it's the only Fibonacci tool that works; other methods are unreliable",
     "There's no point knowing it, it would be completely needless for any trader"
    ],
    "e": "It's useful to know the concept so you understand it when you meet it in others' analysis."
   },
   {
    "q": "What basic inputs is the Fibonacci Fan drawn from?",
    "o": [
     "A combination of a significant high/low and a trendline",
     "Only the market's opening hours, no other factor worth considering",
     "The crossing point of two arbitrary moving averages",
     "Only daily volume; the method considers no other data at all"
    ],
    "e": "The Fibonacci Fan draws its sloping lines from a combination of a significant high/low and a trendline."
   }
  ]
 },
 "203": {
  "t": "The Moving Average Ribbon",
  "s": "Many moving averages together as a visual trend map",
  "cards": [
   {
    "t": "What is a Moving Average Ribbon?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Moving Average Ribbon</strong> shows several (often 5–10) moving averages of different periods on the chart at once — forming a visual \"ribbon\".</p>"
   },
   {
    "t": "How do we read the ribbon's \"width\"?",
    "b": "<p>If the moving averages forming the ribbon <strong style=\"color:#CC66FF\">run closely together</strong> (narrow ribbon), that can signal consolidation/a weak trend; if they SPREAD APART (wide ribbon), that signals a strong, clear trend.</p>"
   },
   {
    "t": "How do we read the ribbon's \"orderliness\"?",
    "b": "<p>If the moving averages are <strong style=\"color:#CC66FF\">neatly in order</strong> (fastest to slowest, not crossing each other), that signals a clean, strong trend; if they get tangled, that signals indecision.</p>"
   },
   {
    "t": "Why is it useful for a quick visual overview?",
    "b": "<p>The Ribbon gives a comprehensive picture of trend strength and orderliness <strong style=\"color:#CC66FF\">at a single glance</strong>, without interpreting every moving-average crossover one by one — saving time in fast day-trading decisions.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is a Moving Average Ribbon?",
    "o": [
     "A single aggregate measure of average daily volume",
     "A single moving average highlighted and shown on its own",
     "Several moving averages of different periods shown together",
     "One moving average drawn as a thick line"
    ],
    "e": "The Ribbon shows several moving averages of different periods together as a visual band."
   },
   {
    "q": "What does it signal when the moving averages run closely together?",
    "o": [
     "Consolidation or a weak trend",
     "The market's official, pre-announced close for the day",
     "Always an immediate, sharp breakout within the next minute",
     "A strong, clear, long-term trend in the market"
    ],
    "e": "Moving averages running closely together can signal consolidation or a weak trend."
   },
   {
    "q": "What does a widening ribbon signal?",
    "o": [
     "An immediate, mandatory halt to trading everywhere",
     "A sudden, significant rise in the broker's commission",
     "Consolidation and falling volatility in the market",
     "A strong, clear trend"
    ],
    "e": "A widening ribbon (moving averages spreading apart) signals a strong, clear trend."
   },
   {
    "q": "What does an orderly arrangement without crossovers signal?",
    "o": [
     "A clean, strong trend",
     "That the daily close is imminent",
     "It always clearly signals a sideways, directionless market",
     "Always indecision and a confused, unpredictable trend"
    ],
    "e": "An orderly arrangement without crossovers signals a clean, strong trend."
   },
   {
    "q": "Why is it useful for a quick visual overview?",
    "o": [
     "It shows trend strength and orderliness at a glance",
     "It isn't, it complicates the analysis process",
     "Because it can only be displayed on the monthly timeframe",
     "Because it completely replaces the need for every other indicator"
    ],
    "e": "The Ribbon gives a comprehensive picture of trend strength and orderliness at a glance."
   }
  ]
 },
 "204": {
  "t": "Chikou Span — Ichimoku's Lagging Line",
  "s": "The close projected back into the past, which can give confirmation",
  "cards": [
   {
    "t": "What is the Chikou Span?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Chikou Span (lagging line)</strong> is one component of the Ichimoku system — it projects the current close BACK into the past (typically 26 periods earlier) and compares it with past price.</p>"
   },
   {
    "t": "How do we use it as a confirmation tool?",
    "b": "<p>If the Chikou Span is <strong style=\"color:#CC66FF\">ABOVE past price</strong>, that counts as bullish confirmation; if BELOW, bearish confirmation — an extra \"vote\" alongside the other Ichimoku components.</p>"
   },
   {
    "t": "Why is this \"projected back\" approach unique?",
    "b": "<p>Unlike most indicators, which focus on the future or the present, the Chikou Span <strong style=\"color:#CC66FF\">deliberately compares the present with the past</strong> — an unusual viewpoint, but one that fits Ichimoku's philosophy.</p>"
   },
   {
    "t": "Why is it only a supplementary tool, not a standalone signal?",
    "b": "<p>On its own the Chikou Span is <strong style=\"color:#CC66FF\">rarely a primary basis for decisions</strong> — it's used rather together with the other Ichimoku components (cloud, Tenkan/Kijun) as a confirming \"final check\".</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the Chikou Span?",
    "o": [
     "The close projected into the past, compared with earlier price",
     "The weighted aggregate average of daily volume",
     "A precise mathematical forecast of future price",
     "One of the broker's premium paid services"
    ],
    "e": "The Chikou Span projects the current close back into the past, comparing it with earlier price."
   },
   {
    "q": "What does it mean if it sits above past price?",
    "o": [
     "It gives bearish, negative confirmation in the system",
     "It always signals an immediate, sharp trend reversal",
     "Nothing, it never has any real, practical meaning",
     "Bullish confirmation"
    ],
    "e": "If the Chikou Span sits above past price, that counts as bullish confirmation."
   },
   {
    "q": "Why is this approach unique compared with other indicators?",
    "o": [
     "It deliberately compares the present with the past",
     "Because it analyses only future prices",
     "Because it only projects the future and never looks at the past",
     "It isn't unique, every indicator works exactly this way"
    ],
    "e": "Unlike most indicators, the Chikou Span deliberately compares the present with the past."
   },
   {
    "q": "Why is it only a supplementary tool?",
    "o": [
     "It always serves as a standalone, primary basis for decisions",
     "Because it's only theoretical and hardly used anywhere in practice",
     "Because it never gives the trader useful, relevant information",
     "It's useful as confirmation together with other Ichimoku components"
    ],
    "e": "The Chikou Span is rarely a primary decision basis; it's useful together with the other components."
   },
   {
    "q": "How many periods back does it typically project the close?",
    "o": [
     "100 periods, covering the whole timeframe",
     "Just 1 period, the most recent candle's",
     "It never projects anything back, always looking forward",
     "26 periods"
    ],
    "e": "The Chikou Span typically projects the close 26 periods back."
   }
  ]
 },
 "211": {
  "t": "The Spinning Top Candle",
  "s": "Small body, two longer wicks — the classic sign of indecision",
  "cards": [
   {
    "t": "What is a Spinning Top?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Spinning Top</strong> is a small-bodied candle with wicks of SIMILAR LENGTH on both sides — unlike a Doji, there is a small but visible body, not just a thin line.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"54.2\" width=\"16\" height=\"21.1\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Spinning Top: small body, wicks of similar length on both sides</p>"
   },
   {
    "t": "What does a Spinning Top signal?",
    "b": "<p>Like the Doji, the Spinning Top signals <strong style=\"color:#CC66FF\">indecision and a balanced struggle</strong> between buyers and sellers — neither side gained a significant edge during the period.</p>"
   },
   {
    "t": "How does it differ from a Doji?",
    "b": "<p>A Spinning Top <strong style=\"color:#CC66FF\">has a small but visible body</strong> (there's some difference between open and close), while with a Doji that difference is practically zero — the Spinning Top is a \"milder\" sign of indecision.</p>"
   },
   {
    "t": "When is this pattern most significant?",
    "b": "<p>Like other indecision signals, the Spinning Top is most significant <strong style=\"color:#CC66FF\">at the end of a trend, at an important level</strong> — in the middle of a strong trend, without context, it's less informative.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises a Spinning Top?",
    "o": [
     "A small-bodied candle with wicks of similar length on both sides",
     "A large-bodied candle with minimal, barely visible wicks",
     "Just one long straight line with no wick",
     "A large-bodied candle with no wicks"
    ],
    "e": "A Spinning Top is a small-bodied candle with wicks of similar length on both sides."
   },
   {
    "q": "What does a Spinning Top signal?",
    "o": [
     "Clear, one-way buyer dominance",
     "A strong, clear, guaranteed trend continuation",
     "Indecision and a balanced struggle between buyers and sellers",
     "Always an immediate, sharp reversal within the next minute"
    ],
    "e": "A Spinning Top signals indecision, since neither buyers nor sellers gained an edge."
   },
   {
    "q": "How does it differ from a Doji?",
    "o": [
     "A Spinning Top is always much bigger than any Doji",
     "It has a small but visible body; with a Doji that difference is zero",
     "There's never any meaningful, practical difference between them",
     "The Doji never actually occurs in real markets"
    ],
    "e": "A Spinning Top has a small but visible body, while a Doji's is practically zero."
   },
   {
    "q": "When is this pattern most significant?",
    "o": [
     "It's always completely insignificant and never worth watching",
     "At the end of a trend, at an important level",
     "In the middle of a strong trend, regardless of any level",
     "Only at weekends, when the market is closed anyway"
    ],
    "e": "A Spinning Top is most significant at the end of a trend, at an important level; without context it's less informative."
   },
   {
    "q": "Look: small body, similar wicks on both sides — what is it?",
    "o": [
     "A type of Engulfing pattern that swallows the previous one",
     "A Marubozu, which is a strong candle without wicks",
     "A Piercing Line, which penetrates deep into the previous body",
     "Spinning Top"
    ],
    "e": "A small body with similar-length wicks on both sides points to a classic Spinning Top."
   }
  ]
 },
 "212": {
  "t": "The Belt Hold Pattern",
  "s": "A strong open that shows direction immediately",
  "cards": [
   {
    "t": "What is a Bullish Belt Hold?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Bullish Belt Hold</strong> is a candle that opens at the period's LOWEST point (no lower wick), then closes strongly higher, leaving a long body — signalling immediate, strong buyer control from the open.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"21.3\" width=\"16\" height=\"106.7\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Bullish Belt Hold: opens at the low, closes strongly up, no lower wick</p>"
   },
   {
    "t": "What is a Bearish Belt Hold?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Bearish Belt Hold</strong> is its mirror image: it opens at the period's HIGHEST point (no upper wick), then closes strongly lower — signalling immediate, strong seller control.</p>"
   },
   {
    "t": "Why does signalling immediate control from the open matter?",
    "b": "<p>While many patterns show the balance formed at the END of the period, the Belt Hold shows that <strong style=\"color:#CC66FF\">from the very moment of the open</strong> it was clear which side (buyers/sellers) dominated — no initial indecision or \"battle\".</p>"
   },
   {
    "t": "Why does confirmation matter here too?",
    "b": "<p>As with every candlestick pattern, the Belt Hold is <strong style=\"color:#CC66FF\">more reliable with high volume</strong> and confirmation from the next candle — on its own, in isolation, it's a weaker signal than with context and confirmation.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Bullish Belt Hold pattern?",
    "o": [
     "It opens at the period's low and closes strongly higher",
     "It consists of two equal-sized candles, contradicting the definition",
     "Just a tiny, insignificant candle with no other feature",
     "It opens at the period's high and closes lower, a bearish pattern"
    ],
    "e": "A Bullish Belt Hold opens at the period's lowest point, then closes strongly higher."
   },
   {
    "q": "What characterises the Bearish Belt Hold pattern?",
    "o": [
     "It opens at the high and closes strongly lower",
     "It always consists of two candles, also contradicting the single-candle definition",
     "It consists only of long wicks with no body, contradicting the Belt Hold definition",
     "It opens at the low and closes higher, which describes the Bullish variant"
    ],
    "e": "A Bearish Belt Hold opens at the period's highest point, then closes strongly lower."
   },
   {
    "q": "Why is the Belt Hold special in signalling immediate control?",
    "o": [
     "From the very open it was clear which side dominated the period",
     "Because it always forms mid-period, not at the moment of the open",
     "It isn't special, it's like any other candlestick pattern in the market",
     "Because it only occurs at weekends, never appearing on weekdays"
    ],
    "e": "The Belt Hold shows that from the very moment of the open it was clear which side dominated."
   },
   {
    "q": "Why does confirmation matter for the Belt Hold too?",
    "o": [
     "It doesn't, on its own it's always a sufficient signal in every case",
     "Because the Belt Hold never gives the trader a useful signal",
     "It's more reliable with high volume and confirmation from the next candle",
     "Because confirmation always overrides the original signal, invalidating it"
    ],
    "e": "As with every candlestick pattern, the Belt Hold is more reliable with high volume and confirmation."
   }
  ]
 },
 "213": {
  "t": "Round Numbers as Psychological Levels",
  "s": "Why price often 'sticks' near $100 or $50,000",
  "cards": [
   {
    "t": "Why do round numbers act as support/resistance?",
    "b": "<p>Round price numbers (e.g. $100, $50, $50,000 for Bitcoin) often act as <strong style=\"color:#CC66FF\">psychological levels</strong> — many traders (consciously or not) place orders at these \"round\" levels, creating real, tradable concentration.</p>"
   },
   {
    "t": "Why is this level psychological rather than \"technical\"?",
    "b": "<p>Unlike a previous high/low, a round number <strong style=\"color:#CC66FF\">doesn't stem from the market's past behaviour</strong> but simply from the human brain's tendency to think in round, easy-to-remember numbers.</p>"
   },
   {
    "t": "How can you use this in practice?",
    "b": "<p>If a trade's target or stop-loss falls <strong style=\"color:#CC66FF\">right near a round number</strong>, expect stronger resistance/support there than at a \"random\" price — it's worth placing your levels slightly away, not exactly on the round number.</p>"
   },
   {
    "t": "Why are some round numbers stronger than others?",
    "b": "<p><strong style=\"color:#CC66FF\">\"Rounder\" numbers</strong> (e.g. $100,000 compared with $99,850) typically have a stronger psychological effect — the rounder and more memorable a number, the more likely many traders are watching it.</p>"
   }
  ],
  "qs": [
   {
    "q": "Why can round numbers act as support/resistance?",
    "o": [
     "Many traders place orders at these levels, creating concentration",
     "Because the law requires trading at round numbers in every case",
     "Because the exchange officially designates them; that's official practice",
     "Because round numbers always automatically mean higher volume"
    ],
    "e": "Many traders place orders at round, easy-to-remember numbers, creating real concentration."
   },
   {
    "q": "Why is a round-number level psychological rather than technical?",
    "o": [
     "Because there's no real difference between the two; they're practically the same",
     "It doesn't stem from past market behaviour but from the brain thinking in round numbers",
     "Because it's technical, stemming from past price like a high or low",
     "Because round numbers always form at random, with no logic at all"
    ],
    "e": "A round-number level doesn't stem from past market behaviour but from the brain thinking in round numbers."
   },
   {
    "q": "What should you do if a trade's target falls right near a round number?",
    "o": [
     "Place the level slightly away, allowing for stronger resistance/support",
     "Place it exactly on the round number, because that's always optimal",
     "Always avoid all trading near round numbers, risk-free",
     "Ignore the existence of round numbers completely in every case"
    ],
    "e": "Place the level slightly away, allowing for stronger resistance/support there."
   },
   {
    "q": "Why are some round numbers stronger than others?",
    "o": [
     "Every round number is always exactly equally strong, without exception",
     "'Rounder', more memorable numbers have a stronger psychological effect",
     "Because round-number strength is random, with no pattern behind it",
     "Because smaller numbers are always stronger than bigger round numbers"
    ],
    "e": "'Rounder' and more memorable numbers typically have a stronger psychological effect."
   },
   {
    "q": "Which concepts learned earlier is the round-number phenomenon related to?",
    "o": [
     "The theory of candlestick patterns",
     "The concepts of leverage and margin",
     "Only the broker's execution model, it touches no other concept",
     "Support/resistance and the confluence principle"
    ],
    "e": "The round-number phenomenon is closely related to support/resistance and the confluence principle."
   }
  ]
 },
 "220": {
  "t": "The Concept of Volume Delta",
  "s": "Measuring the difference between buying and selling pressure",
  "cards": [
   {
    "t": "What is Volume Delta?",
    "b": "<p><strong style=\"color:#CC66FF\">Volume Delta</strong> is the DIFFERENCE between the volume of market (aggressive) buy orders and market sell orders — a positive delta signals more buying aggression, a negative delta more selling aggression.</p>"
   },
   {
    "t": "How does it differ from classic total volume?",
    "b": "<p>Classic volume only shows <strong style=\"color:#CC66FF\">HOW MUCH trading</strong> happened — Delta also shows how much of it was aggressive buying and how much aggressive selling, giving finer insight.</p>"
   },
   {
    "t": "Why is Delta divergence useful?",
    "b": "<p>If price <strong style=\"color:#CC66FF\">rises but Volume Delta turns negative</strong> (more aggressive selling than buying), that can signal divergence — weakening underlying buying strength even though price is still rising.</p>"
   },
   {
    "t": "Why is it a more advanced tool for most beginners?",
    "b": "<p>Volume Delta requires <strong style=\"color:#CC66FF\">real-time, tick-level data</strong>, which isn't available on every platform, and interpreting it takes more experience than classic volume analysis.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is Volume Delta?",
    "o": [
     "The average daily commission calculated by the broker",
     "The difference between market buy and sell order volume",
     "The daily change in a company's market capitalisation",
     "The difference between today's and yesterday's volume"
    ],
    "e": "Volume Delta is the difference between market buy and sell order volume."
   },
   {
    "q": "How does it differ from classic volume?",
    "o": [
     "It shows how much was aggressive buying vs selling",
     "Classic volume always gives more accurate data",
     "Volume Delta never relates to trading",
     "No difference, the two are exactly the same"
    ],
    "e": "Classic volume shows only quantity; Delta also shows the share of aggressive buying vs selling."
   },
   {
    "q": "What can a negative Delta with rising price signal?",
    "o": [
     "Nothing, this situation can never actually occur",
     "Divergence, weakening underlying buying strength",
     "Always an immediate, further, guaranteed price rise",
     "Strengthening, healthy buying pressure in the market"
    ],
    "e": "Negative Delta with rising price can signal divergence, weakening buying strength."
   },
   {
    "q": "Why is it a more advanced tool for beginners?",
    "o": [
     "It isn't, it's instantly easy for everyone to understand",
     "It needs real-time, tick-level data, which is rarely available",
     "Because regulators bar retail traders from seeing delta data",
     "Because it can only be calculated in forex at all"
    ],
    "e": "Volume Delta requires real-time, tick-level data, which isn't available on every platform."
   },
   {
    "q": "What does a positive Volume Delta mean?",
    "o": [
     "More aggressive buying than selling took place",
     "More aggressive selling than buying took place",
     "The market's official, complete halt for the day",
     "Daily volume of exactly zero"
    ],
    "e": "A positive Delta means more aggressive buying took place than selling."
   }
  ]
 }
});

// ---- Part 9: lessons 221–252 ----
Object.assign(window.LESSONS_EN, {
 "221": {
  "t": "The Absorption Phenomenon",
  "s": "When even heavy volume can't move price any further",
  "cards": [
   {
    "t": "What is absorption?",
    "b": "<p><strong style=\"color:#CC66FF\">Absorption</strong> occurs when HEAVY VOLUME trades at a price level, yet price doesn't move significantly further — as if someone were \"absorbing\" the pressure without letting price move.</p>"
   },
   {
    "t": "What does this phenomenon assume?",
    "b": "<p>The theory says a <strong style=\"color:#CC66FF\">large, opposite-direction order</strong> (e.g. an institutional buyer) stands behind the level, willing to \"absorb\" all selling without letting price fall — which can signal strong support/resistance.</p>"
   },
   {
    "t": "Why is it hard to identify reliably in real time?",
    "b": "<p>Absorption can only be recognised with certainty <strong style=\"color:#CC66FF\">after the fact, by observing high volume and small price movement together</strong> — in real time it's hard to tell from a simple, temporary pause.</p>"
   },
   {
    "t": "How does it relate to the Volume Profile learned earlier?",
    "b": "<p>Absorption often creates <strong style=\"color:#CC66FF\">high volume nodes (HVN)</strong> on the Volume Profile — these levels where \"absorption\" happened can later act as important support/resistance.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is absorption?",
    "o": [
     "Heavy volume, yet price doesn't move any further",
     "The trading journal's monthly aggregate statistics",
     "Fast movement on low volume",
     "A fixed, mandatory rule for the stop-loss/take-profit ratio"
    ],
    "e": "Absorption occurs when, despite heavy volume, price doesn't move significantly further."
   },
   {
    "q": "What does this phenomenon assume?",
    "o": [
     "Volume never affects price",
     "The market moves at random",
     "A large, opposite order absorbs the pressure",
     "The broker manipulates price"
    ],
    "e": "A large, opposite-direction order can absorb the pressure without letting price move."
   },
   {
    "q": "Why is it hard to identify in real time?",
    "o": [
     "Because it never happens",
     "Only afterwards, by examining volume and price movement together",
     "It isn't hard, it's immediately visible",
     "It only happens in forex"
    ],
    "e": "Absorption can only be recognised afterwards, by observing high volume and small price movement together."
   },
   {
    "q": "Which concept is it related to?",
    "o": [
     "Fibonacci time zones",
     "The Volume Profile's high volume nodes",
     "The daily calendar",
     "The broker's model"
    ],
    "e": "Absorption often creates high volume nodes (HVN) on the Volume Profile."
   },
   {
    "q": "What can absorption signal at a level?",
    "o": [
     "A weak, insignificant level",
     "Strong support/resistance",
     "An immediate, sharp move",
     "A complete market halt"
    ],
    "e": "Absorption can signal strong support/resistance, because someone is willing to absorb large size there."
   }
  ]
 },
 "222": {
  "t": "Layering the RSI Across Timeframes",
  "s": "When you watch short- and long-term momentum at once",
  "cards": [
   {
    "t": "What is the concept of multi-timeframe RSI layering?",
    "b": "<p>Instead of looking at the RSI on just ONE timeframe (e.g. 5-minute), <strong style=\"color:#CC66FF\">multi-timeframe layering</strong> examines the RSI on shorter (e.g. 5-minute) AND longer (e.g. hourly, daily) timeframes at once.</p>"
   },
   {
    "t": "Why is it a stronger signal when several timeframes' RSI agree?",
    "b": "<p>If the <strong style=\"color:#CC66FF\">short- AND long-timeframe RSI</strong> point the same way (e.g. both oversold, or both showing rising momentum), that's a far more reliable signal than looking at a single timeframe.</p>"
   },
   {
    "t": "What if different timeframes' RSI contradict each other?",
    "b": "<p>If the short-term RSI is <strong style=\"color:#CC66FF\">overbought but the long-term one is far from it</strong>, that can suggest only a short-term correction within the longer trend is likely, not a full reversal.</p>"
   },
   {
    "t": "Why is this related to the multi-timeframe analysis learned earlier?",
    "b": "<p>This technique is a concrete, RSI-specific application of the <strong style=\"color:#CC66FF\">multi-timeframe analysis</strong> learned earlier — the same principle (considering the small and big picture together), applied to one specific indicator.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the concept of multi-timeframe RSI layering?",
    "o": [
     "Looking only at the daily RSI, never examining other timeframes",
     "Dropping the RSI entirely and always using another indicator instead",
     "Always looking at the RSI on a single timeframe, ignoring others",
     "Examining the RSI on shorter and longer timeframes at the same time"
    ],
    "e": "Multi-timeframe RSI layering means examining the RSI on shorter and longer timeframes at once."
   },
   {
    "q": "Why is it a stronger signal when several timeframes' RSI agree?",
    "o": [
     "It isn't, it's always as reliable as a single timeframe alone",
     "If several timeframes' RSI point the same way, the signal is far more reliable",
     "Because the RSI can never be used on several timeframes, only one",
     "Because several timeframes always contradict each other in practice"
    ],
    "e": "If several timeframes' RSI point the same way, the signal is far more reliable than a single timeframe."
   },
   {
    "q": "What can it signal if the short-term RSI is overbought but the long-term is far from it?",
    "o": [
     "That only a short-term correction within the longer trend is likely",
     "That the RSI is broken, signalling a technical fault in the calculation",
     "That every position must be closed immediately, regardless of conditions",
     "Always a full trend reversal, meaning the long-term trend changes"
    ],
    "e": "If the short-term RSI is overbought but the long-term isn't, that may signal only a short-term correction."
   },
   {
    "q": "Which concept learned earlier is this technique related to?",
    "o": [
     "Reading the order book",
     "The theory of short squeezes",
     "Timing position entries",
     "Multi-timeframe analysis"
    ],
    "e": "This technique is a concrete, RSI-specific application of the multi-timeframe analysis learned earlier."
   },
   {
    "q": "What principle do multi-timeframe analysis and RSI layering share?",
    "o": [
     "Only the shortest timeframe really counts; ignore the others",
     "The long timeframe always automatically overrides the short one",
     "They share no principle; they remain completely independent concepts",
     "Considering the small and big picture together leads to stronger decisions"
    ],
    "e": "The shared principle: considering the small and big picture together leads to stronger, more reliable decisions."
   }
  ]
 },
 "228": {
  "t": "Harmonic Patterns — The Gartley",
  "s": "Geometric patterns built on precise Fibonacci ratios",
  "cards": [
   {
    "t": "What is the concept of harmonic patterns?",
    "b": "<p><strong style=\"color:#CC66FF\">Harmonic patterns</strong> (Gartley, Butterfly, Bat and others) are geometrically precisely defined patterns built on successive, exact Fibonacci ratios that signal potential turning points.</p>"
   },
   {
    "t": "What is the Gartley's basic structure?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Gartley</strong> has five points (X, A, B, C, D), where each leg (XA, AB, BC, CD) relates to the previous one in a defined Fibonacci ratio — point \"D\" is the potential entry/reversal zone.</p>"
   },
   {
    "t": "Why do these patterns demand serious precision?",
    "b": "<p>Harmonic patterns demand <strong style=\"color:#CC66FF\">strict, mathematically exact ratios</strong> — if the ratios aren't close enough to the Fibonacci targets, the pattern is considered invalid, unlike many other, more loosely defined chart patterns.</p>"
   },
   {
    "t": "Why treat this as an advanced tool requiring serious practice?",
    "b": "<p>Identifying and measuring harmonic patterns precisely requires <strong style=\"color:#CC66FF\">significant practice and specialised software support</strong> — it's a tool for more advanced traders who specialise in it, not a beginner technique.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the concept of harmonic patterns?",
    "o": [
     "Random, patternless chart shapes without logic or system",
     "Shapes defined only by volume, ignoring other factors",
     "Geometrically precise patterns built on exact Fibonacci ratios",
     "A measure of the daily average price, which belongs to another topic"
    ],
    "e": "Harmonic patterns are geometrically precisely defined patterns built on exact Fibonacci ratios."
   },
   {
    "q": "How many points make up the Gartley's basic structure?",
    "o": [
     "5 points (X, A, B, C, D)",
     "Only 2 points, not enough to describe a complex pattern",
     "Only 1 point, which wouldn't form any real structure on the chart",
     "10 points, too many for a classic harmonic pattern"
    ],
    "e": "The Gartley has five points (X, A, B, C, D) with defined Fibonacci ratios."
   },
   {
    "q": "Which point is the Gartley's potential entry/reversal zone?",
    "o": [
     "Point D",
     "Point X, which is the pattern's starting reference point",
     "There's no specific entry point; the pattern gives no such signal",
     "Point A, merely the pattern's first, intermediate element"
    ],
    "e": "Point 'D' is the Gartley's potential entry/reversal zone, where the pattern completes."
   },
   {
    "q": "Why do harmonic patterns demand serious precision?",
    "o": [
     "Because they're only theoretical and don't exist in real trading",
     "Because harmonic patterns can never be applied to real markets",
     "They demand strict Fibonacci ratios, otherwise the pattern is invalid",
     "They don't, any approximate ratio remains acceptable"
    ],
    "e": "Harmonic patterns demand strict, mathematically exact ratios."
   },
   {
    "q": "Why is harmonic pattern analysis considered an advanced technique?",
    "o": [
     "Because harmonic patterns are always simpler than classic chart patterns",
     "Because anyone can master it instantly, without practice or prior knowledge",
     "Because it's only recommended for beginners, not useful for experienced traders",
     "Precise identification needs significant practice and specialised software"
    ],
    "e": "Identifying harmonic patterns requires significant practice and specialised software support."
   }
  ]
 },
 "229": {
  "t": "The AB=CD Pattern",
  "s": "The simplest harmonic pattern, a good starting point",
  "cards": [
   {
    "t": "What is the AB=CD pattern?",
    "b": "<p><strong style=\"color:#CC66FF\">AB=CD</strong> is the simplest form of harmonic pattern — two successive price legs (AB and CD), where the CD leg's LENGTH and usually also its DURATION roughly match the AB leg.</p>"
   },
   {
    "t": "Why is it a good starting point compared with the more complex Gartley?",
    "b": "<p>AB=CD has <strong style=\"color:#CC66FF\">fewer points and simpler rules</strong> than a full Gartley or Butterfly — a good practice ground before trying the more complex, 5-point harmonic patterns.</p>"
   },
   {
    "t": "Which Fibonacci ratio characterises the BC retracement?",
    "b": "<p>The retracement between points B and C is typically a <strong style=\"color:#CC66FF\">61.8% or 78.6%</strong> Fibonacci ratio of the AB leg — helping confirm it's a genuine AB=CD pattern.</p>"
   },
   {
    "t": "Why does confirmation matter here too?",
    "b": "<p>As with every harmonic pattern, AB=CD is <strong style=\"color:#CC66FF\">only a probabilistic signal</strong> — when point \"D\" is reached, it's worth waiting for a confirming candle or volume signal before fully committing to the position.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the AB=CD pattern?",
    "o": [
     "The most complex harmonic pattern of all",
     "One of the broker's paid subscription services",
     "A type of indicator that measures volume precisely",
     "The simplest form of harmonic pattern, with two similar legs"
    ],
    "e": "AB=CD is the simplest harmonic pattern, with two successive legs of similar length."
   },
   {
    "q": "Why is it a good starting point for more complex patterns?",
    "o": [
     "It isn't, you should always start learning with the Gartley",
     "Because the AB=CD pattern never occurs in real markets",
     "It has fewer points and simpler rules",
     "Because AB=CD is always much less reliable than the Gartley"
    ],
    "e": "It has fewer points and simpler rules, a good practice ground before more complex patterns."
   },
   {
    "q": "Which ratio characterises the BC retracement?",
    "o": [
     "Always exactly 50%, without exception",
     "61.8% or 78.6%",
     "Always exactly 100%, never less",
     "There's never a defined, fixed ratio for this leg"
    ],
    "e": "The BC retracement is typically a 61.8% or 78.6% Fibonacci ratio of the AB leg."
   },
   {
    "q": "Why does confirmation matter at point 'D' too?",
    "o": [
     "Because the AB=CD pattern always gives a false signal",
     "Because point 'D' is always exactly at the top",
     "It doesn't, the pattern alone is always a sufficient guarantee",
     "It's only probabilistic, so it's worth waiting for a candle or volume"
    ],
    "e": "AB=CD is only a probabilistic signal, so it's worth waiting for confirmation at point 'D'."
   },
   {
    "q": "How is AB=CD similar to the Gartley?",
    "o": [
     "Both are geometric patterns built on Fibonacci ratios",
     "They're not similar in the slightest",
     "The Gartley never contains Fibonacci ratios at any point",
     "AB=CD is always larger than the Gartley pattern"
    ],
    "e": "Both belong to the harmonic pattern family, built on Fibonacci ratios."
   }
  ]
 },
 "233": {
  "t": "Case Study: When Every Signal Lines Up",
  "s": "A strong confluence zone, step by step",
  "cards": [
   {
    "t": "Setting up the situation",
    "b": "<p>An asset is in an uptrend. Price starts to pull back, and <strong style=\"color:#CC66FF\">four different signals</strong> point to the same narrow price zone at once.</p>"
   },
   {
    "t": "Signal 1: Fibonacci retracement",
    "b": "<p>The pullback arrives exactly at the <strong style=\"color:#CC66FF\">61.8% Fibonacci level</strong> — one of the strongest, most-watched retracement ratios.</p>"
   },
   {
    "t": "Signals 2–3: moving average and previous support",
    "b": "<p>At the same level sit the <strong style=\"color:#CC66FF\">200-day moving average AND a previous, clearly visible horizontal support</strong> — two completely independent technical tools confirming the same point.</p>"
   },
   {
    "t": "Signal 4: a Bullish Pin Bar + the decision",
    "b": "<p>When price reaches this zone, a <strong style=\"color:#CC66FF\">Pin Bar with a long lower wick</strong> appears on high volume. This is the fourth, independent confirmation — the combined strength of four signals is far more reliable than any one of them alone.</p>"
   }
  ],
  "qs": [
   {
    "q": "How many independent signals line up in this case study?",
    "o": [
     "Only 1, which wouldn't be enough to form a strong confluence zone",
     "4 (Fibonacci, moving average, previous support, Pin Bar)",
     "Only 2, fewer than described",
     "More than 10, an exaggeration for the specific case shown"
    ],
    "e": "Four independent signals line up: a Fibonacci level, a moving average, a previous support and a Pin Bar."
   },
   {
    "q": "Why is this fourfold agreement stronger than any signal alone?",
    "o": [
     "Because only the Fibonacci level counts; the other signals don't matter",
     "Because four signals always guarantee four times the profit",
     "It isn't, the number of agreeing signals doesn't affect the outcome",
     "By confluence, several independent confirmations increase reliability"
    ],
    "e": "By the confluence principle, the more independent signals confirm a level, the more reliable the signal."
   },
   {
    "q": "What role does volume play when the Pin Bar appears?",
    "o": [
     "High volume always weakens the signal, contradicting market logic",
     "Volume doesn't matter in this particular case either",
     "Volume is always irrelevant for candlestick patterns, in every case",
     "High volume further strengthens the Pin Bar signal's reliability"
    ],
    "e": "A Pin Bar accompanied by high volume is more reliable because it signals real market force."
   },
   {
    "q": "Why does it matter that the moving average and the previous support are independent?",
    "o": [
     "Because independence is only an aesthetic matter with no practical meaning",
     "Independence means they come from different logic, giving stronger confirmation",
     "Because dependent signals are always stronger than independent ones",
     "It doesn't, any two signals would be equally good for the decision"
    ],
    "e": "Independence means they arise from different analytical logic, giving stronger confirmation."
   },
   {
    "q": "What is the lesson when every signal lines up?",
    "o": [
     "Confluence has no practical significance in real trading",
     "The strongest decisions often rest on several independent signals agreeing",
     "The fewer signals you rely on, the better and more reliable the decision",
     "Watching a single signal is enough for every decision; others are needless"
    ],
    "e": "The strongest, most reliable trading decisions often rest on several independent technical signals agreeing."
   }
  ]
 },
 "237": {
  "t": "Case Study: Handling Sudden News With an Open Position",
  "s": "When an unexpected announcement arrives mid-trade",
  "cards": [
   {
    "t": "The situation: an open position, unexpected news",
    "b": "<p>Zsófi has an open long position when <strong style=\"color:#CC66FF\">unexpected, negative news</strong> about the asset breaks. Price immediately starts to fall sharply.</p>"
   },
   {
    "t": "The first reaction: the stop-loss is already there",
    "b": "<p>Because Zsófi <strong style=\"color:#CC66FF\">set the stop-loss on the broker's server as soon as she opened the position</strong> (rather than just \"watching\" manually), the stop triggers before she even needs to react.</p>"
   },
   {
    "t": "What would have happened without a stop-loss?",
    "b": "<p>If Zsófi hadn't set a stop in advance and <strong style=\"color:#CC66FF\">tried to react to the news manually</strong>, the price could have fallen much further during the seconds spent deciding, before she managed to close the position.</p>"
   },
   {
    "t": "The review afterwards: identifying the news candle",
    "b": "<p>Zsófi <strong style=\"color:#CC66FF\">marks this trade</strong> in her journal as news-affected — helping her separate this external event, which distorts her statistics, from the performance of her \"normal\" setups.</p>"
   }
  ],
  "qs": [
   {
    "q": "Why did Zsófi's stop-loss trigger immediately when the news broke?",
    "o": [
     "Because the broker closed it manually, with human intervention",
     "By chance; it had nothing to do with the stop, just a coincidence",
     "Because news automatically deletes all positions in every case",
     "Because she'd set the stop in advance on the broker's server, which reacted instantly"
    ],
    "e": "Zsófi had set the stop in advance on the broker's server, which reacted automatically to the move."
   },
   {
    "q": "What might have happened if Zsófi hadn't set a stop-loss in advance?",
    "o": [
     "The broker would certainly have protected the position without any action",
     "Price could have fallen much further while she reacted manually",
     "The position would always have stayed profitable automatically, risk-free",
     "No difference, the outcome would have been the same in every case"
    ],
    "e": "Without a stop-loss, price could have fallen much further during the time spent reacting manually."
   },
   {
    "q": "What does Zsófi mark in her journal about this trade afterwards?",
    "o": [
     "She deletes it entirely, as if the trade never happened",
     "She marks it as news-affected, separating it from 'normal' setups",
     "She uses only this trade as the basis for building future strategy",
     "Nothing, news-affected trades aren't worth journalling"
    ],
    "e": "Zsófi marks the trade as news-affected, separating it from her normal setups' performance."
   },
   {
    "q": "Which concepts does this case study mainly relate to?",
    "o": [
     "Only the Kelly Criterion, which is solely about position sizing",
     "Only the broker's execution model, which also belongs to another area",
     "The importance of stop-losses and identifying news candles",
     "Only daily seasonality, which fundamentally concerns another topic"
    ],
    "e": "The case relates to the importance of stop-losses and identifying news candles afterwards."
   },
   {
    "q": "What is the lesson of sudden news hitting an open position?",
    "o": [
     "Stop-losses are never worth using because they limit profit",
     "A stop-loss set in advance on the server gives critical protection",
     "News never affects open positions in any case",
     "Journalling is needless for news-driven trades, useful in other cases"
    ],
    "e": "A stop-loss set in advance on the server gives critical protection against unexpected, fast moves."
   }
  ]
 },
 "238": {
  "t": "Case Study: Recognising a Trend Day",
  "s": "When the market goes one way all day, and why not to fight it",
  "cards": [
   {
    "t": "The situation: an unusually steady rise",
    "b": "<p>Márk notices that an asset has been <strong style=\"color:#CC66FF\">rising steadily without pause</strong> since the open — no significant pullbacks, every small correction quickly absorbed.</p>"
   },
   {
    "t": "The recognition: ADX and market structure",
    "b": "<p>Márk checks the <strong style=\"color:#CC66FF\">ADX indicator</strong> — a high value above 40, signalling a strong trend. Market structure also keeps showing higher highs and higher lows.</p>"
   },
   {
    "t": "The temptation: shorting because it's 'gone too far'",
    "b": "<p>Many in Márk's trading community start shorting, saying the rise is <strong style=\"color:#CC66FF\">\"excessive\" and \"bound to drop soon\"</strong>. Márk recognises this classic mistake learned earlier: trading against the trend on a trend day.</p>"
   },
   {
    "t": "The decision and the result",
    "b": "<p>Márk <strong style=\"color:#CC66FF\">joins the trend with long positions on pullbacks</strong> rather than trading against it. At the end of the day the trend continues, and the early shorts suffer significant losses in the squeeze-like continued rise.</p>"
   }
  ],
  "qs": [
   {
    "q": "Which ADX value confirmed Márk's suspicion of a strong trend?",
    "o": [
     "A value above 40",
     "Exactly 0, which would mean no trend at all",
     "A value below 10, which would rather mean a weak trend or sideways market",
     "ADX has no relevance in this particular trading situation"
    ],
    "e": "An ADX above 40 signals a strong trend, confirming Márk's observation of the steady rise."
   },
   {
    "q": "What market structure characterised the trend day?",
    "o": [
     "Random, patternless jumps, which don't fit the trend-day description",
     "Higher highs and higher lows",
     "Lower highs and lower lows, which would point to a downtrend",
     "Completely flat, sideways movement, contradicting the strong trend"
    ],
    "e": "Market structure kept showing higher highs and higher lows, pointing to a healthy uptrend."
   },
   {
    "q": "Which classic mistake does Márk recognise in his community?",
    "o": [
     "Sticking too strictly to the daily limit, which doesn't fit this situation",
     "Sizing positions too small, which would be a different problem",
     "Taking profits too early, which would relate rather to another topic",
     "Trading against the trend just because it has 'gone too far'"
    ],
    "e": "Márk recognises the classic mistake: on a strong trend day many start trading against the trend."
   },
   {
    "q": "What does Márk do with his own positions?",
    "o": [
     "Immediately opens a maximum stake in a random direction, without analysis",
     "Shorts too, joining the crowd's opinion and panic",
     "Joins the trend with long positions on pullbacks",
     "Stays out of the market completely all day, avoiding every decision"
    ],
    "e": "Márk joins the trend with long positions on pullbacks, rather than following the crowd against it."
   },
   {
    "q": "What happens to the early shorts by the end of the day?",
    "o": [
     "The market turns and proves them right, confirming their decision",
     "They make significant profits, vindicating their contrarian strategy",
     "They end at exactly zero, completely neutralising their risk",
     "They suffer significant losses as the rise continues"
    ],
    "e": "The early shorts suffer significant losses because the trend continues against them."
   }
  ]
 },
 "242": {
  "t": "Harmonic Patterns — The Butterfly",
  "s": "The Gartley's extended relative, with a deeper retracement",
  "cards": [
   {
    "t": "What is the Butterfly pattern?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Butterfly</strong> is another five-point harmonic pattern (X, A, B, C, D) following a structure similar to the Gartley, but point \"D\" EXTENDS BEYOND point \"X\" rather than just retracing to it.</p>"
   },
   {
    "t": "How does it differ from the Gartley?",
    "b": "<p>While the Gartley's \"D\" point is typically at <strong style=\"color:#CC66FF\">a 78.6% retracement of the X-A leg</strong>, the Butterfly's \"D\" point extends BEYOND it, typically at a 127–161.8% extension, signalling a more extreme move.</p>"
   },
   {
    "t": "Why does this difference matter in practice?",
    "b": "<p>The Butterfly signals a potential reversal <strong style=\"color:#CC66FF\">after a larger, more extreme move</strong> than the Gartley — which may mean that with a Butterfly you'd also see a stronger overbought/oversold condition on other indicators at the same time.</p>"
   },
   {
    "t": "Why does it also demand serious precision?",
    "b": "<p>Like the Gartley, the Butterfly demands <strong style=\"color:#CC66FF\">strict Fibonacci ratios</strong> — if the ratios aren't exact enough, it can't be considered a true Butterfly, only random price movement.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Butterfly compared with the Gartley?",
    "o": [
     "It has fewer points, giving a simpler structure",
     "Point 'D' extends beyond point 'X' rather than just retracing to it",
     "It always signals a smaller move than the Gartley, limiting its effect",
     "It never contains Fibonacci ratios, unlike the Gartley"
    ],
    "e": "In the Butterfly, point 'D' extends beyond point 'X', unlike the Gartley's retracement."
   },
   {
    "q": "Which ratio typically characterises the Butterfly's point 'D'?",
    "o": [
     "A 127–161.8% extension",
     "There's no defined ratio; the trader can choose freely",
     "50%, which is rather the Gartley's retracement level",
     "Always exactly 100%, meaning the whole original move"
    ],
    "e": "The Butterfly's point 'D' is typically at a 127–161.8% extension."
   },
   {
    "q": "Why can the Butterfly signal a more extreme market state than the Gartley?",
    "o": [
     "Because the Butterfly always appears on smaller moves",
     "Its larger extension likely comes with a stronger overbought state elsewhere too",
     "It doesn't, it always shows the same moderate movement",
     "Because the Butterfly never relates to other indicators in any way"
    ],
    "e": "The Butterfly signals a reversal after a larger, more extreme move, likely with a stronger overbought state."
   },
   {
    "q": "Why does the Butterfly also demand serious precision?",
    "o": [
     "It demands strict Fibonacci ratios, otherwise it isn't a true Butterfly",
     "Because it's only theoretical and doesn't exist in real market data",
     "Because the Butterfly can never be applied in practical trading",
     "It doesn't, any approximate ratio is acceptable for identification"
    ],
    "e": "The Butterfly also demands strict Fibonacci ratios, otherwise it can't be considered a true pattern."
   },
   {
    "q": "What do the Gartley and Butterfly patterns have in common?",
    "o": [
     "Both are five-point structures built on Fibonacci ratios",
     "The Gartley never contains a point D, unlike the Butterfly",
     "Only the Butterfly really exists; the Gartley remains theoretical",
     "Both are completely random, patternless chart formations"
    ],
    "e": "Both are five-point structures built on Fibonacci ratios, differing only in point D's position."
   }
  ]
 },
 "245": {
  "t": "The Harami Cross Pattern",
  "s": "A special Harami variant where the second candle is a Doji",
  "cards": [
   {
    "t": "What is the Harami Cross?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Harami Cross</strong> is a special variant of the Harami learned earlier, where the small second candle isn't just small but is actually a <strong style=\"color:#CC66FF\">Doji</strong> — open and close nearly identical.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"12.0\" x2=\"134.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"23.0\" width=\"16\" height=\"99.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"67.2\" x2=\"166.0\" y2=\"89.3\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"72.8\" width=\"16\" height=\"5.5\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Harami Cross: the tiny second candle is Doji-shaped</p>"
   },
   {
    "t": "Why is it a stronger signal than a plain Harami?",
    "b": "<p>Because a Doji <strong style=\"color:#CC66FF\">signals indecision on its own</strong>, the Harami Cross combines the strength of both patterns — the Harami structure (a small candle inside a big one) AND the Doji's extreme indecision together give a stronger warning.</p>"
   },
   {
    "t": "How does it fit into the pattern ranking learned earlier?",
    "b": "<p>In the <strong style=\"color:#CC66FF\">candlestick pattern ranking</strong> learned earlier, the plain Harami counted as a weaker signal — the Harami Cross partly compensates for that weakness by adding the Doji, but still needs confirmation.</p>"
   },
   {
    "t": "When is this pattern most significant?",
    "b": "<p>As with every indecision signal, the Harami Cross is most significant <strong style=\"color:#CC66FF\">at an important level, at the end of a trend</strong> — wait for the next candle's confirmation before fully committing.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the Harami Cross?",
    "o": [
     "A special variant of the Harami where the second candle is a Doji",
     "A completely new pattern with no connection to the Harami",
     "A type of Engulfing pattern that swallows the previous candle's body",
     "Another name for the Marubozu, meaning a strong candle without wicks"
    ],
    "e": "The Harami Cross is a special variant of the Harami where the second candle is a Doji."
   },
   {
    "q": "Why is the Harami Cross a stronger signal than a plain Harami?",
    "o": [
     "The Harami structure and the Doji's indecision together give a stronger signal",
     "Because a Doji never signals indecision, contrary to its definition",
     "Because the Harami Cross is always bigger than a plain Harami",
     "It isn't stronger, it stays exactly as significant in every case"
    ],
    "e": "Combining the Harami structure with the Doji's indecision, the Harami Cross gives a stronger signal."
   },
   {
    "q": "How does the Harami Cross fit into the pattern ranking learned earlier?",
    "o": [
     "It's always stronger than the Engulfing in every comparison",
     "It has no place in the ranking, falling entirely outside the earlier categories",
     "It partly compensates for the plain Harami's weakness but still needs confirmation",
     "It always counts as the weakest signal of all patterns, without exception"
    ],
    "e": "The Harami Cross partly compensates for the Harami's weakness but still needs confirmation."
   },
   {
    "q": "Why wait for a confirming candle after a Harami Cross?",
    "o": [
     "Because the Harami pattern never works in any market, ever",
     "It isn't necessary; you can always enter immediately without thought or analysis",
     "Even with a Doji, the Harami family stays a modest signal",
     "Because waiting for a confirming candle makes the trade risk-free"
    ],
    "e": "The Harami counts as a weaker signal, so it's worth waiting for a confirming candle."
   },
   {
    "q": "How is the Bearish Harami Cross similar to the plain Bearish Harami?",
    "o": [
     "It's an indicator measuring volume precisely, not a candlestick pattern",
     "Both appear after a big green candle, as a bearish signal",
     "It's the same as the Bullish Harami in every respect, with no difference",
     "A small-bodied candle after a big red one, which would give a bullish signal"
    ],
    "e": "Both follow a big green candle with a smaller one, giving a bearish signal."
   }
  ]
 },
 "248": {
  "t": "Piercing Line and Dark Cloud Cover",
  "s": "Two-candle patterns that penetrate deep into the previous body",
  "cards": [
   {
    "t": "What is a Piercing Line?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Piercing Line</strong> is a bullish pattern: a big red candle is followed by a green candle that closes ABOVE THE MIDDLE of the previous body (but doesn't reach its open) — showing a partial but significant recovery.</p>"
   },
   {
    "t": "What is a Dark Cloud Cover?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Dark Cloud Cover</strong> is its mirror image: a big green candle is followed by a red candle that closes BELOW the middle of the previous body — a bearish signal.</p>"
   },
   {
    "t": "How does it differ from the Engulfing pattern?",
    "b": "<p>In the Engulfing pattern the second candle <strong style=\"color:#CC66FF\">COMPLETELY engulfs</strong> the first — with the Piercing Line/Dark Cloud Cover the second candle penetrates only PARTIALLY (to the middle of the body), giving a weaker but still significant signal.</p>"
   },
   {
    "t": "Why does the \"at least past the middle\" rule matter?",
    "b": "<p>If the second candle <strong style=\"color:#CC66FF\">doesn't reach the middle of the previous body</strong>, the pattern isn't a valid Piercing Line or Dark Cloud Cover — a concrete, measurable threshold that separates it from a weaker, insignificant pullback.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is a Piercing Line?",
    "o": [
     "A bearish pattern that always closes deep and low",
     "A bearish pattern where the second candle closes below the body",
     "A bullish pattern where the second candle closes above the body's middle",
     "The minimum stake size set by the broker"
    ],
    "e": "The Piercing Line is a bullish pattern where the second candle closes above the middle of the previous body."
   },
   {
    "q": "What is a Dark Cloud Cover?",
    "o": [
     "The Piercing Line's mirror image, with a bearish signal",
     "A bullish pattern, a variant of the Piercing Line",
     "A technical indicator that tracks volume",
     "Exactly the same as the Piercing Line in every respect"
    ],
    "e": "The Dark Cloud Cover mirrors the Piercing Line: a bearish signal with a candle closing below the body's middle."
   },
   {
    "q": "How does it differ from the Engulfing?",
    "o": [
     "The Engulfing pattern never carries any real meaning",
     "The Engulfing covers it completely; this only reaches the middle",
     "The Piercing Line always has a bigger body than the Engulfing",
     "There's never any meaningful difference between the two"
    ],
    "e": "In the Engulfing the second candle completely covers the first; here it only reaches the middle."
   },
   {
    "q": "Why does the 'at least the middle' rule matter?",
    "o": [
     "Because this rule can never be applied in a real market",
     "It doesn't, any small penetration is always enough",
     "It gives a concrete threshold separating it from an insignificant pullback",
     "Because the middle can never be measured precisely with any tool"
    ],
    "e": "The rule gives a concrete, measurable threshold, separating a valid pattern from an insignificant pullback."
   },
   {
    "q": "What does a Dark Cloud Cover signal?",
    "o": [
     "A continued strong rise over the next days, for certain",
     "Nothing, it's merely aesthetic decoration on the chart",
     "A bearish signal, a possible reversal after an uptrend",
     "Always an immediate, extreme, guaranteed price drop"
    ],
    "e": "The Dark Cloud Cover is a bearish signal, indicating a possible reversal at the end of an uptrend."
   }
  ]
 },
 "250": {
  "t": "Harmonic Patterns — The Bat",
  "s": "The third common harmonic shape, with a shallower retracement",
  "cards": [
   {
    "t": "What is the Bat pattern?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Bat</strong> is the third common five-point harmonic pattern — like the Gartley, point \"D\" stays WITHIN point \"X\", but at a SHALLOWER retracement, typically 88.6%.</p>"
   },
   {
    "t": "How does it differ from the Gartley and the Butterfly?",
    "b": "<p>The three patterns differ in where point \"D\" sits: <strong style=\"color:#CC66FF\">Gartley ~78.6%, Bat ~88.6% (both within X), Butterfly ~127–161.8% (beyond X)</strong> — this spectrum helps tell them apart.</p>"
   },
   {
    "t": "Why does telling them apart precisely matter?",
    "b": "<p>If you mix up the patterns, you may set a <strong style=\"color:#CC66FF\">wrong target or stop level</strong> — each harmonic pattern has its own specific ratios that can't be swapped.</p>"
   },
   {
    "t": "Why don't you need to memorise all three as a beginner?",
    "b": "<p>Most trading software <strong style=\"color:#CC66FF\">automatically recognises and marks</strong> these patterns — the point is to UNDERSTAND the concept (precise Fibonacci ratios, the X-A-B-C-D structure), not to calculate every ratio from memory.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Bat pattern?",
    "o": [
     "Point D always extends beyond X, which is rather the Butterfly's trait",
     "Point D stays within X, typically at an 88.6% retracement",
     "It occurs only with cryptocurrencies, never in other asset classes",
     "It never contains Fibonacci ratios, contrary to the essence of harmonic patterns"
    ],
    "e": "In the Bat, point D stays within X, typically at an 88.6% retracement."
   },
   {
    "q": "How can the three patterns be ordered by point D's position?",
    "o": [
     "They all sit at exactly the same level, with no difference between them",
     "Butterfly, Bat, Gartley, all within the same position",
     "Gartley (~78.6%), Bat (~88.6%), Butterfly (~127–161.8%, beyond X)",
     "There's no difference; the three are practically identical in structure"
    ],
    "e": "The three differ in point D's position: Gartley, Bat and Butterfly with ever larger extension."
   },
   {
    "q": "Why does telling harmonic patterns apart precisely matter?",
    "o": [
     "Because telling them apart is never possible; they're too similar",
     "Because only one harmonic pattern really exists in market practice",
     "Mixing them up can lead to a wrong target or stop level",
     "It doesn't matter which one you identify for the trading decision"
    ],
    "e": "Mixing them up can give a wrong target or stop level, because each has its own ratios."
   },
   {
    "q": "Why don't beginners need to calculate every harmonic ratio from memory?",
    "o": [
     "Most trading software automatically recognises and marks these patterns",
     "Because harmonic patterns can never be used without exact calculation",
     "Because harmonic patterns are obsolete and nobody uses them in practice",
     "Because no precision is needed for these patterns; any ratio is acceptable"
    ],
    "e": "Most trading software automatically recognises and marks harmonic patterns."
   },
   {
    "q": "What do all three harmonic patterns have in common?",
    "o": [
     "Each remains a completely random, patternless chart formation",
     "Each rests on exactly the same ratio, with no difference between them",
     "Each follows the X-A-B-C-D structure with precise Fibonacci ratios",
     "Only the Butterfly contains Fibonacci ratios; the other two don't"
    ],
    "e": "All three follow the same X-A-B-C-D structure, with precise but different ratios."
   }
  ]
 },
 "252": {
  "t": "The Williams %R Indicator",
  "s": "A momentum oscillator similar to the Stochastic, but on an inverted scale",
  "cards": [
   {
    "t": "What is Williams %R?",
    "b": "<p><strong style=\"color:#CC66FF\">Williams %R</strong> is a momentum oscillator that measures where the close sits within the recent price range — like the Stochastic, but on an <strong style=\"color:#CC66FF\">inverted scale from 0 to -100</strong>.</p>"
   },
   {
    "t": "Which range is the overbought/oversold zone?",
    "b": "<p>Traditionally a value above -20 counts as <strong style=\"color:#CC66FF\">overbought</strong>, below -80 as <strong style=\"color:#CC66FF\">oversold</strong>.</p>"
   },
   {
    "t": "Why is the scale inverted compared with the Stochastic?",
    "b": "<p>Larry Williams's original formula gives <strong style=\"color:#CC66FF\">negative values</strong>, from 0 to -100 — purely a calculation convention; the underlying logic is the same as the Stochastic's.</p>"
   },
   {
    "t": "Why can it signal faster than the RSI?",
    "b": "<p>Williams %R reacts <strong style=\"color:#CC66FF\">more sensitively and faster</strong> to price movement than the RSI — an advantage for quick signals, but also a drawback, since it can give more false signals.</p>"
   }
  ],
  "qs": [
   {
    "q": "What does Williams %R measure?",
    "o": [
     "Total daily trading volume, ignoring other data",
     "What the broker charges you per day",
     "The precise determination of the market's official opening time",
     "The close's position within the recent price range, on an inverted scale"
    ],
    "e": "Williams %R measures where the close sits within the recent price range, on a 0 to -100 scale."
   },
   {
    "q": "Which value traditionally signals an overbought state?",
    "o": [
     "0, which in theory can never occur in practice",
     "Exactly -50, which would be the scale's neutral midpoint",
     "A value above -20",
     "A value below -80, which would rather mean the oversold zone"
    ],
    "e": "Traditionally a value above -20 counts as overbought on the Williams %R scale."
   },
   {
    "q": "How is Williams %R similar to the Stochastic Oscillator?",
    "o": [
     "Both measure the close's position within the recent price range",
     "The Stochastic never uses a price range and relies on other data entirely",
     "Williams %R measures only volume, not price at all",
     "Not at all, they're indicators based on completely independent logic"
    ],
    "e": "Both indicators measure where the close sits within the recent price range, just on different scales."
   },
   {
    "q": "Why can Williams %R be more sensitive than the RSI?",
    "o": [
     "Because the RSI never reacts to any price movement in practice",
     "It isn't, both indicators react at exactly the same speed",
     "Because Williams %R can only be calculated on weekly charts",
     "It reacts faster to price movement, but can therefore give more false signals"
    ],
    "e": "Williams %R reacts more sensitively and faster than the RSI — an advantage, but also a drawback due to more false signals."
   },
   {
    "q": "Who developed the Williams %R indicator?",
    "o": [
     "The broker's technical team, created as an internal development",
     "An unknown, unidentified trader in the early twentieth century",
     "Larry Williams",
     "J. Welles Wilder, who is actually better known for other indicators"
    ],
    "e": "Williams %R was developed by Larry Williams, after whom the indicator is named."
   }
  ]
 }
});

// ---- Part 10: lessons 253–288 ----
Object.assign(window.LESSONS_EN, {
 "253": {
  "t": "CCI — Commodity Channel Index",
  "s": "Measures how far price deviates from its statistical average",
  "cards": [
   {
    "t": "What is the basic idea of the CCI?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Commodity Channel Index (CCI)</strong> measures how far the current price deviates from the <strong style=\"color:#CC66FF\">statistical average price</strong> — it was originally developed to identify commodity market cycles.</p>"
   },
   {
    "t": "Which level signals an extreme state?",
    "b": "<p>A value <strong style=\"color:#CC66FF\">above +100</strong> can signal overbought, <strong style=\"color:#CC66FF\">below -100</strong> oversold, although the CCI can in theory move in an <strong style=\"color:#CC66FF\">unlimited range</strong>.</p>"
   },
   {
    "t": "How is this different from the RSI's 0–100 scale?",
    "b": "<p>The RSI is always <strong style=\"color:#CC66FF\">bounded</strong> between 0 and 100, while the CCI can <strong style=\"color:#CC66FF\">in theory swing without limit</strong> — which can help measure the strength of extreme trends.</p>"
   },
   {
    "t": "What is it used for in practice today?",
    "b": "<p>Although originally designed for commodities, today it's applied to <strong style=\"color:#CC66FF\">any asset</strong> — useful both for trend-following and for spotting divergences.</p>"
   }
  ],
  "qs": [
   {
    "q": "What does the CCI measure?",
    "o": [
     "How far the current price deviates from the statistical average",
     "The ratio of daily volume to average volume",
     "The average length of candle wicks",
     "Trend direction based on two moving averages"
    ],
    "e": "The CCI measures how far the current price deviates from the statistical average over a period."
   },
   {
    "q": "Which market was the CCI originally developed for?",
    "o": [
     "Only the bond market, excluding other asset classes",
     "Commodity markets",
     "Only forex, never applied to any other asset class",
     "Only cryptocurrencies, which didn't even exist then"
    ],
    "e": "The CCI was originally developed to identify commodity market cycles, hence its name."
   },
   {
    "q": "How does the CCI's scale differ from the RSI's?",
    "o": [
     "The RSI is unbounded in theory, the CCI always stays within 0–100",
     "No meaningful difference, both are bounded to exactly 0–100",
     "The CCI can move in an unlimited range in theory; the RSI is bounded to 0–100",
     "The CCI can never go above 100, unlike the unbounded RSI"
    ],
    "e": "The RSI is always bounded to 0–100, while the CCI can in theory move in an unlimited range."
   },
   {
    "q": "Which value can signal an extreme overbought state on the CCI?",
    "o": [
     "50, which in theory can never occur in a real calculation",
     "A value below -100, which would rather mean the oversold zone",
     "A value above +100",
     "Exactly 0, which would be the scale's neutral midpoint"
    ],
    "e": "A CCI value above +100 traditionally can signal an overbought state."
   },
   {
    "q": "What can the CCI be used for today, beyond its original commodity purpose?",
    "o": [
     "Only determining daily opening hours, no other purpose",
     "Still strictly commodities, nothing else",
     "Merely totting up trading fees",
     "Trend-following and divergence-spotting on any asset"
    ],
    "e": "Today the CCI can be applied to any asset for trend-following and spotting divergences."
   }
  ]
 },
 "254": {
  "t": "The Aroon Indicator",
  "s": "Measures a trend's strength and start as a function of time",
  "cards": [
   {
    "t": "What is the basic idea of the Aroon indicator?",
    "b": "<p><strong style=\"color:#CC66FF\">Aroon</strong> measures how much time has passed since the last high or low — its name comes from Sanskrit, meaning <strong style=\"color:#CC66FF\">'dawn's early light'</strong>, referring to the start of a new trend.</p>"
   },
   {
    "t": "What does the Aroon system consist of?",
    "b": "<p>Two lines: <strong style=\"color:#CC66FF\">Aroon Up</strong> (based on time since the latest high) and <strong style=\"color:#CC66FF\">Aroon Down</strong> (based on time since the latest low), both on a 0–100 scale.</p>"
   },
   {
    "t": "What does a high Aroon Up with a low Aroon Down signal?",
    "b": "<p>It signals a <strong style=\"color:#CC66FF\">strong uptrend</strong> — a fresh high, an old low, a typical bullish configuration.</p>"
   },
   {
    "t": "When do the Aroon lines cross?",
    "b": "<p>A <strong style=\"color:#CC66FF\">crossover</strong> of Aroon Up and Down is often seen as a sign of a trend change, much like a moving-average crossover.</p>"
   }
  ],
  "qs": [
   {
    "q": "What does the Aroon indicator measure?",
    "o": [
     "The average width of the daily price range",
     "The distance between volume peaks",
     "How much time has passed since the last high or low",
     "The divergence between volume and price"
    ],
    "e": "Aroon measures how much time has passed since the last high or low within a period."
   },
   {
    "q": "What does the Aroon system consist of?",
    "o": [
     "Only numbers, with no visual line on the chart",
     "A single line; the indicator has no other component",
     "Aroon Up and Aroon Down lines",
     "Three lines, which would make the indicator needlessly complex"
    ],
    "e": "The Aroon system consists of two lines, Aroon Up and Aroon Down, both on a 0–100 scale."
   },
   {
    "q": "What does a high Aroon Up combined with a low Aroon Down signal?",
    "o": [
     "A strong downtrend, contradicting what a high Aroon Up means",
     "A strong uptrend",
     "Nothing, this combination never carries real meaning in the market",
     "Complete uncertainty about market direction, with no pattern"
    ],
    "e": "A high Aroon Up with a low Aroon Down signals a strong uptrend."
   },
   {
    "q": "What can a crossover of the Aroon Up and Down lines signal?",
    "o": [
     "Nothing, crossovers never matter in market analysis",
     "Always immediate, extreme, guaranteed volatility in the market",
     "A possible trend change",
     "That the exchange must shut for the rest of the session"
    ],
    "e": "An Aroon crossover is often regarded as a sign of a possible trend change."
   },
   {
    "q": "Where does the name Aroon come from?",
    "o": [
     "A Sanskrit word meaning 'dawn's early light'",
     "The name of a developer company that set the indicator's market standard",
     "A random combination of letters with no meaning",
     "The broker's official product name, serving marketing purposes"
    ],
    "e": "The name Aroon comes from a Sanskrit word meaning 'dawn's early light', referring to a new trend's start."
   }
  ]
 },
 "260": {
  "t": "Equal Highs and Equal Lows",
  "s": "When price hits the same level twice, collecting liquidity",
  "cards": [
   {
    "t": "What is the Equal Highs (EQH) phenomenon?",
    "b": "<p><strong style=\"color:#CC66FF\">Equal Highs</strong> form when price reaches the same high level <strong style=\"color:#CC66FF\">two or more times</strong> without breaking it significantly.</p>"
   },
   {
    "t": "Why does this matter in light of the liquidity grab learned earlier?",
    "b": "<p>At the Equal Highs level many traders place <strong style=\"color:#CC66FF\">stop-losses</strong> on shorts — this pooled liquidity can be an attractive target for a liquidity grab.</p>"
   },
   {
    "t": "What is the Equal Lows counterpart?",
    "b": "<p><strong style=\"color:#CC66FF\">Equal Lows</strong> are the same phenomenon to the downside — a low touched twice, where long holders' stops can cluster.</p>"
   },
   {
    "t": "Why do traders watch these levels?",
    "b": "<p>After an Equal High/Low level is swept, a <strong style=\"color:#CC66FF\">strong reversal</strong> can often follow, since the pooled liquidity has been \"used up\".</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the Equal Highs phenomenon?",
    "o": [
     "When price reaches ever-higher highs",
     "When price rises continuously without stopping",
     "When two consecutive highs close at different heights",
     "When price reaches the same high level two or more times"
    ],
    "e": "Equal Highs form when price reaches the same high level two or more times."
   },
   {
    "q": "Why are Equal Highs related to the liquidity grab theory learned earlier?",
    "o": [
     "Because a liquidity grab never relates to any specific price level",
     "Stops clustering at the EQH level can be an attractive liquidity-grab target",
     "They aren't, they remain completely independent concepts",
     "Because Equal Highs always rule out a liquidity grab entirely"
    ],
    "e": "The pooled liquidity (stops) at the Equal Highs level can be an attractive target for a liquidity grab."
   },
   {
    "q": "What is the Equal Lows phenomenon?",
    "o": [
     "A low touched twice, where long holders' stops can cluster",
     "The official, pre-announced close of daily trading",
     "A series of ever-deeper lows",
     "The same as Equal Highs in every respect, with no difference"
    ],
    "e": "Equal Lows are a low touched twice, where long holders' stops can cluster."
   },
   {
    "q": "What do many expect after these levels are swept (grabbed)?",
    "o": [
     "Nothing, no meaningful move ever follows a sweep",
     "Continued movement in the same direction as the sweep",
     "A strong reversal, since the pooled liquidity has been 'used up'",
     "The market being officially halted for that trading day"
    ],
    "e": "After an Equal High/Low sweep a strong reversal can often follow, as the pooled liquidity is used up."
   },
   {
    "q": "Why do Equal High/Low levels often fail to break much further?",
    "o": [
     "Because price never reaches these levels in real trading",
     "On the second touch price often just grabs the liquidity before reversing",
     "Because the law forbids breaking such levels in every market",
     "Because traders always close their positions at the first touch"
    ],
    "e": "On the second touch price often just grabs the liquidity before reversing, without breaking much further."
   }
  ]
 },
 "261": {
  "t": "Premium and Discount Zones",
  "s": "A relative-price concept measured against the market's equilibrium",
  "cards": [
   {
    "t": "What is the Premium zone?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Premium zone</strong> is the upper half of a given move, where price counts as \"expensive\" relative to that range — typically above the 50% level.</p>"
   },
   {
    "t": "What is the Discount zone?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Discount zone</strong> is the lower half of the move, where price counts as \"cheap\" relative to the range — typically below the 50% level.</p>"
   },
   {
    "t": "How is this concept used in practice?",
    "b": "<p>Many look for buying opportunities in the <strong style=\"color:#CC66FF\">Discount zone</strong> and selling/short opportunities in the <strong style=\"color:#CC66FF\">Premium zone</strong>, much like with Fibonacci retracement.</p>"
   },
   {
    "t": "How is it similar to Fibonacci retracement?",
    "b": "<p>Both concepts examine <strong style=\"color:#CC66FF\">relative position</strong> within a move — the 50% level is the basis of the Premium/Discount split, much like Fibonacci's 50% retracement level.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the Premium zone?",
    "o": [
     "Any price band where volume is above average",
     "The upper half of a move, where price counts as expensive relative to the range",
     "The lower half of a move, where price counts as cheap",
     "The lower half of the move, where price is favourable"
    ],
    "e": "The Premium zone is the upper half of a move, where price counts as expensive relative to the range."
   },
   {
    "q": "What is the Discount zone?",
    "o": [
     "The range's upper edge, where price is most expensive",
     "The upper half of the move, where price is expensive",
     "The lower half of a move, where price counts as cheap relative to the range",
     "The middle third of the whole price range"
    ],
    "e": "The Discount zone is the lower half of a move, where price counts as cheap relative to the range."
   },
   {
    "q": "Where do many look for buying opportunities with this concept?",
    "o": [
     "In the Premium zone, which would rather mean selling opportunities",
     "Always exactly in the middle of the range, regardless of zone",
     "In the Discount zone",
     "They never look for buying opportunities with this concept"
    ],
    "e": "Many look for buying opportunities in the Discount zone (the lower half of the move)."
   },
   {
    "q": "How is the Premium/Discount concept similar to Fibonacci retracement?",
    "o": [
     "Fibonacci retracement never relates to position within a move",
     "There's no meaningful similarity; they're completely independent",
     "The Premium/Discount concept applies only to forex",
     "Both examine relative position within a move, around the 50% level"
    ],
    "e": "Both examine relative position within a move; the 50% level is the basis of the split in each."
   },
   {
    "q": "Which level typically separates the Premium and Discount zones?",
    "o": [
     "The 100% level, which would mark the end of the whole move",
     "The 50% level",
     "There's no specific dividing level; the split is entirely subjective",
     "The 0% level, which would mark the move's starting point"
    ],
    "e": "The 50% level typically separates the Premium zone (above) from the Discount zone (below)."
   }
  ]
 },
 "262": {
  "t": "Matching Low and Matching High",
  "s": "Two candles with nearly the same close — the body-focused relative of the Tweezer",
  "cards": [
   {
    "t": "What is a Matching Low?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Matching Low</strong> consists of two candles whose <strong style=\"color:#CC66FF\">closes are nearly identical</strong> — a bullish signal at the end of a downtrend.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"20.3\" x2=\"134.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"36.9\" width=\"16\" height=\"82.9\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"12.0\" x2=\"166.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"28.6\" width=\"16\" height=\"8.3\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Matching Low: two candles with the same close</p>"
   },
   {
    "t": "How does it differ from a Tweezer Bottom?",
    "b": "<p>The Tweezer focuses on the <strong style=\"color:#CC66FF\">lows</strong> (wicks), the Matching Low on the <strong style=\"color:#CC66FF\">close</strong> — closely related patterns, but not identical.</p>"
   },
   {
    "t": "What is a Matching High?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Matching High</strong> is the reverse: two candles with nearly identical closes at the end of an uptrend, as a bearish signal.</p>"
   },
   {
    "t": "Why does context matter here too?",
    "b": "<p>As with every similar pattern, the Matching Low/High is most significant <strong style=\"color:#CC66FF\">at an important level, at the end of a trend</strong>, and needs confirmation.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Matching Low pattern?",
    "o": [
     "Two candles with nearly identical closes, at the end of a downtrend",
     "A pattern of just one candle, with no other element",
     "Four equal-sized candles of the same colour in a row",
     "Two candles with completely different, mismatched closes"
    ],
    "e": "A Matching Low is two candles with nearly identical closes, a bullish signal at the end of a downtrend."
   },
   {
    "q": "How does the Matching Low differ from the Tweezer Bottom?",
    "o": [
     "The Tweezer never actually occurs in real market practice",
     "The Matching Low always has a bigger body than any Tweezer",
     "The Tweezer focuses on the lows (wicks), the Matching Low on the close",
     "The Matching Low focuses on the wicks, the Tweezer on the close"
    ],
    "e": "The Tweezer focuses on the lows (wicks), the Matching Low on the close — related but not identical."
   },
   {
    "q": "What is a Matching High?",
    "o": [
     "Two candles with the same open, with a bullish signal",
     "The Matching Low's reverse, at the end of an uptrend, with a bearish signal",
     "Exactly the same as the Matching Low in every respect",
     "Two equal lows in a downtrend"
    ],
    "e": "A Matching High is two candles with nearly identical closes at the end of an uptrend, a bearish signal."
   },
   {
    "q": "When is this pair of patterns most significant?",
    "o": [
     "In the middle of a strong trend, regardless of context",
     "In a sideways market, regardless of level",
     "At the end of a trend, at an important support or resistance level",
     "In the middle of a strong, continuing trend"
    ],
    "e": "Like many other signals, the Matching Low/High is most significant at an important level, at the end of a trend."
   },
   {
    "q": "What should you do after a Matching Low/High appears?",
    "o": [
     "Immediately trade the opposite direction, risk-free",
     "Immediately open a full stake without confirmation",
     "Wait for confirmation from the next candle",
     "Ignore it entirely because it never carries real meaning"
    ],
    "e": "As with most candlestick patterns, wait for the next candle's confirmation after a Matching Low/High."
   }
  ]
 },
 "263": {
  "t": "The Separating Lines Pattern",
  "s": "Two candles starting from the same open, in opposite directions",
  "cards": [
   {
    "t": "What characterises the Separating Lines pattern?",
    "b": "<p><strong style=\"color:#CC66FF\">Separating Lines</strong> consist of two candles that start <strong style=\"color:#CC66FF\">from the same opening price</strong> but move in opposite directions.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"12.0\" x2=\"134.0\" y2=\"73.9\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"19.7\" width=\"16\" height=\"50.3\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"15.9\" x2=\"166.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"70.0\" width=\"16\" height=\"50.3\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Separating Lines: same open, second candle in the opposite direction</p>"
   },
   {
    "t": "What does Bullish Separating Lines signal?",
    "b": "<p>In an uptrend, after a <strong style=\"color:#CC66FF\">red candle</strong>, a <strong style=\"color:#CC66FF\">green candle</strong> opens from the same level and keeps rising — signalling the trend's continuation.</p>"
   },
   {
    "t": "Why is it a continuation, not a reversal signal?",
    "b": "<p>Despite the identical open, the second candle <strong style=\"color:#CC66FF\">reconfirms the main trend's direction</strong>, as if \"separating\" itself from the previous, opposite candle.</p>"
   },
   {
    "t": "Why is it a rarer, lesser-known pattern?",
    "b": "<p>Separating Lines are <strong style=\"color:#CC66FF\">less common and less studied</strong> than the main patterns — useful to know, but not worth basing a primary strategy on.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Separating Lines pattern?",
    "o": [
     "Two candles with completely different opens, contradicting the definition",
     "Four equal-sized candles in a row moving the same way",
     "A single standalone candle with nothing else",
     "Two candles starting from the same open but moving in opposite directions"
    ],
    "e": "Separating Lines are two candles starting from the same open but moving in opposite directions."
   },
   {
    "q": "What does Bullish Separating Lines signal?",
    "o": [
     "An immediate, complete trend reversal down, contradicting its name",
     "A bearish reversal after a green candle",
     "The trend continuing upwards after an opposite candle",
     "A trend reversal to the downside"
    ],
    "e": "Bullish Separating Lines signal the trend continuing upwards, with a green candle after a red one."
   },
   {
    "q": "Why is Separating Lines a continuation rather than a reversal signal?",
    "o": [
     "Because the pattern always appears only in a sideways, directionless market",
     "Because Separating Lines never relate to the trend's direction in any way",
     "Because it always signals a reversal, contradicting its own name",
     "The second candle reconfirms the main trend, separating itself from the first"
    ],
    "e": "The second candle reconfirms the main trend's direction, separating itself from the opposite first candle."
   },
   {
    "q": "Why is Separating Lines less known than other patterns?",
    "o": [
     "Because Separating Lines never actually occur in real market practice",
     "It occurs less often and is less studied than the main patterns",
     "Because it's only theoretical and traders don't use it in practice",
     "It isn't less known; it's the most used pattern for every trader"
    ],
    "e": "Separating Lines are less common and less studied than the main, better-known candlestick patterns."
   },
   {
    "q": "How should you treat the Separating Lines pattern in practice?",
    "o": [
     "Ignore it completely, because it's never useful in trading",
     "Build a primary, standalone strategy solely on this pattern",
     "It's useful to know, but not worth basing a primary strategy on",
     "Discard every other pattern and focus only on this one"
    ],
    "e": "Separating Lines are useful to know, but being less known and tested, not worth basing a primary strategy on."
   }
  ]
 },
 "264": {
  "t": "The Stick Sandwich Pattern",
  "s": "A green candle 'sandwiched' between two red candles with the same close",
  "cards": [
   {
    "t": "What characterises the Stick Sandwich pattern?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Stick Sandwich</strong> has three candles: a green candle \"sandwiched\" between <strong style=\"color:#CC66FF\">two red candles with the same close</strong>.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"12.0\" x2=\"118.0\" y2=\"85.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"20.6\" width=\"16\" height=\"55.9\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"72.1\" x2=\"150.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"80.7\" width=\"16\" height=\"38.7\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"20.6\" x2=\"182.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"24.9\" width=\"16\" height=\"98.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Stick Sandwich: a green candle squeezed between two red candles with the same close</p>"
   },
   {
    "t": "What does this pattern signal?",
    "b": "<p>The Stick Sandwich can signal a <strong style=\"color:#CC66FF\">bullish reversal</strong> — the two red candles' identical close shows the fall stalled twice at the same level.</p>"
   },
   {
    "t": "How does it differ from a Tweezer Bottom?",
    "b": "<p>The Stick Sandwich has <strong style=\"color:#CC66FF\">three candles</strong>, with an opposite-direction candle in between — a Tweezer has only two candles, right next to each other.</p>"
   },
   {
    "t": "Why is a close touched twice considered a strong level?",
    "b": "<p>If price <strong style=\"color:#CC66FF\">closes at the same level twice</strong>, that can point to strong, real support — much like the Equal Lows concept learned earlier.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Stick Sandwich pattern?",
    "o": [
     "Three red candles, each closing lower",
     "Three consecutive green candles",
     "A red candle squeezed between two green candles with different closes",
     "A green candle squeezed between two red candles with the same close"
    ],
    "e": "The Stick Sandwich is three candles: a green candle squeezed between two red candles with the same close."
   },
   {
    "q": "What does the Stick Sandwich pattern signal?",
    "o": [
     "A bullish reversal, since the fall stalled twice at the same level",
     "Bearish continuation after the second red candle",
     "A certain further slide over the coming sessions",
     "Nothing — the sandwich is meaningless chart noise"
    ],
    "e": "The Stick Sandwich can signal a bullish reversal, as the two identical closes show the fall stalled twice."
   },
   {
    "q": "How does the Stick Sandwich differ from a Tweezer Bottom?",
    "o": [
     "The Stick Sandwich consists of only two candles",
     "The Stick Sandwich always has a smaller body than any Tweezer",
     "It has three candles with an opposite one in between; the Tweezer has only two",
     "No meaningful difference; they're practically the same pattern"
    ],
    "e": "The Stick Sandwich has three candles with an opposite one in between, while the Tweezer has just two adjacent candles."
   },
   {
    "q": "Why is a close touched twice considered a strong level?",
    "o": [
     "It doesn't matter; the close never has any real link to a level's strength",
     "Because touching twice always weakens the level's real relevance",
     "If price closes at the same level twice, that can point to strong, real support",
     "Because the close never affects the strength of support/resistance levels"
    ],
    "e": "If price closes at the same level twice, that can point to strong, real support, like Equal Lows."
   },
   {
    "q": "Which concept learned earlier does the Stick Sandwich's logic resemble?",
    "o": [
     "The Bull Flag pattern",
     "The Head and Shoulders pattern",
     "The Cup and Handle pattern",
     "The Equal Lows concept"
    ],
    "e": "The Stick Sandwich's logic resembles the Equal Lows concept, where touching twice strengthens the level."
   }
  ]
 },
 "270": {
  "t": "The Donchian Channel",
  "s": "One of the oldest trend-following tools, built only on extremes",
  "cards": [
   {
    "t": "What is the Donchian Channel based on?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Donchian Channel</strong> marks a period's <strong style=\"color:#CC66FF\">highest and lowest price</strong> as its upper and lower bands — one of the simplest, oldest trend-following tools.</p>"
   },
   {
    "t": "Why is this indicator so simple?",
    "b": "<p>There's no complex formula behind it — it just marks the <strong style=\"color:#CC66FF\">raw, most extreme prices</strong>, yet famous traders (e.g. the Turtle Traders) built entire strategies on it.</p>"
   },
   {
    "t": "How do traders trade the Donchian breakout?",
    "b": "<p>The classic strategy: buy when price <strong style=\"color:#CC66FF\">breaks the upper band</strong> (a new N-day high), go short when the lower band breaks.</p>"
   },
   {
    "t": "Why does the period length strongly affect the signals?",
    "b": "<p>A shorter period (e.g. 10 days) gives <strong style=\"color:#CC66FF\">more frequent, less significant</strong> signals, a longer one (e.g. 55 days) <strong style=\"color:#CC66FF\">rarer, weightier</strong> signals.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the Donchian Channel based on?",
    "o": [
     "The exponential average of a period's closes",
     "A complex formula calculating average daily volume",
     "The simple average of the period's closes",
     "A period's highest and lowest price"
    ],
    "e": "The Donchian Channel marks a period's highest and lowest price as upper and lower bands."
   },
   {
    "q": "Why is the Donchian Channel simple yet famous?",
    "o": [
     "Because it rests on an extremely complex formula, which gives it credibility",
     "Because it's only theoretical and traders never actually used it",
     "Because it works only for cryptocurrencies, never other asset classes",
     "There's no complex formula behind it, yet famous traders built strategies on it"
    ],
    "e": "The Donchian Channel rests on a simple, raw price range, yet famous traders (e.g. the Turtle Traders) built strategies on it."
   },
   {
    "q": "What is the classic Donchian breakout strategy?",
    "o": [
     "Buying on a break of the lower band, shorting on a break of the upper band",
     "Never trading band breaks, only inside the channel",
     "Buying on a break of the upper band, shorting on a break of the lower band",
     "Always entering in the middle of the channel, regardless of breaks"
    ],
    "e": "The classic strategy buys on a break of the upper band (new high) and shorts on a break of the lower band."
   },
   {
    "q": "How does the period length affect Donchian signals?",
    "o": [
     "Only the longest period (365 days) can give a real, valid signal",
     "Period length affects only daily volume, not the signals",
     "A shorter period gives frequent, smaller signals; a longer one rarer, weightier ones",
     "It doesn't; every period gives exactly the same signal, always"
    ],
    "e": "A shorter period gives more frequent, less significant signals; a longer one rarer, weightier signals."
   },
   {
    "q": "Which famous group of traders built a strategy on Donchian principles?",
    "o": [
     "The Turtle Traders",
     "Wall Street bankers, who traded mainly with institutional capital",
     "The broker's own internal trading desk, which developed the tool",
     "Modern crypto traders working with the newest tools"
    ],
    "e": "The famous Turtle Traders built their breakout strategy on Donchian Channel principles."
   }
  ]
 },
 "279": {
  "t": "Volume-Weighted Moving Average (VWMA)",
  "s": "The moving average that builds volume into the calculation",
  "cards": [
   {
    "t": "What is the VWMA?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Volume-Weighted Moving Average (VWMA)</strong> is a moving average that gives <strong style=\"color:#CC66FF\">more weight to higher-volume periods</strong>, unlike the plain SMA, which treats every day equally.</p>"
   },
   {
    "t": "How does it differ from VWAP?",
    "b": "<p>VWAP <strong style=\"color:#CC66FF\">resets every day</strong>, while VWMA is a <strong style=\"color:#CC66FF\">continuous, rolling moving average</strong> spanning several periods, like the SMA/EMA.</p>"
   },
   {
    "t": "Why does volume weighting matter?",
    "b": "<p>If price moved a lot on a high-volume day, that reflects <strong style=\"color:#CC66FF\">a more significant market consensus</strong> than a similar move on a low-volume day — the VWMA takes this difference into account.</p>"
   },
   {
    "t": "What is it used for in practice?",
    "b": "<p>The VWMA <strong style=\"color:#CC66FF\">can be used like</strong> any other moving average — for trend-following, as dynamic support/resistance, or for crossovers with another moving average.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the VWMA?",
    "o": [
     "A moving average that gives every period equal weight",
     "A moving average that gives the oldest periods more weight",
     "Simply a standalone measure of total daily trading volume",
     "A moving average that gives higher-volume periods more weight"
    ],
    "e": "The VWMA is a moving average that gives higher-volume periods more weight, unlike the plain SMA."
   },
   {
    "q": "How does the VWMA differ from VWAP?",
    "o": [
     "VWAP never relates to volume, contrary to its name",
     "No meaningful difference; they're practically the same indicator",
     "VWAP resets each day; VWMA is a continuous, rolling moving average",
     "VWMA always resets each day, exactly like VWAP"
    ],
    "e": "VWAP resets every day, while VWMA is a continuous, rolling moving average spanning several periods."
   },
   {
    "q": "Why does volume weighting matter for the VWMA?",
    "o": [
     "Because volume weighting always distorts, never improves, the average's accuracy",
     "It doesn't; volume never relates to calculating a moving average",
     "Because low-volume days always matter more than high-volume ones",
     "A move on a high-volume day reflects a more significant market consensus"
    ],
    "e": "A move on a high-volume day reflects a more significant market consensus, so it gets more weight in the VWMA."
   },
   {
    "q": "What can the VWMA be used for in practice?",
    "o": [
     "Trend-following, dynamic support/resistance, and crossovers with another average",
     "Only determining the broker's commission, it's unsuitable for anything else",
     "Only calculating the average daily number of trades, nothing else",
     "Determining the market's official opening hours, nothing else"
    ],
    "e": "The VWMA can be used like any moving average: for trend-following, as a dynamic level, or for crossovers."
   },
   {
    "q": "How is the VWMA similar to the plain moving averages (SMA/EMA) learned earlier?",
    "o": [
     "SMA/EMA always account for volume, whereas the VWMA never does",
     "The VWMA can never be used for trend-following, unlike the SMA and EMA",
     "Both try to determine a period's average price, with different weighting",
     "Not at all; it rests on completely different, incomparable logic"
    ],
    "e": "Like the SMA/EMA, the VWMA tries to determine a period's average price, just with different weighting logic."
   }
  ]
 },
 "282": {
  "t": "The Supertrend Indicator",
  "s": "An ATR-based trend-following line that gives simple buy/sell signals",
  "cards": [
   {
    "t": "What is the Supertrend based on?",
    "b": "<p><strong style=\"color:#CC66FF\">Supertrend</strong> uses ATR to draw a dynamic line that sits below or above the price, giving a simple, visual trend signal.</p>"
   },
   {
    "t": "What does the line's colour change signal?",
    "b": "<p>If the Supertrend line <strong style=\"color:#CC66FF\">moves below the price and turns green</strong>, that's a bullish signal; if it moves above and turns red, bearish.</p>"
   },
   {
    "t": "Why is it popular among beginners?",
    "b": "<p>Supertrend is <strong style=\"color:#CC66FF\">extremely easy</strong> to read — no complex analysis needed; the line's colour gives the signal on its own.</p>"
   },
   {
    "t": "What is its main drawback in a sideways market?",
    "b": "<p>Like many trend-following tools, Supertrend can give <strong style=\"color:#CC66FF\">many false signals</strong> during sideways, directionless market phases.</p>"
   }
  ],
  "qs": [
   {
    "q": "What does Supertrend use to draw its line?",
    "o": [
     "The width of the Bollinger Bands",
     "The RSI",
     "ATR (Average True Range)",
     "The official mandatory cap on the number of daily trades"
    ],
    "e": "Supertrend uses ATR (Average True Range) to draw its dynamic line."
   },
   {
    "q": "What does it signal when the Supertrend line turns green below the price?",
    "o": [
     "A bearish signal",
     "A bearish signal, which in the system would rather come with red",
     "A bullish, upward signal",
     "Nothing, the colour change never has real meaning in the market"
    ],
    "e": "When the Supertrend line moves below price and turns green, that counts as a bullish signal."
   },
   {
    "q": "Why is Supertrend popular among beginners?",
    "o": [
     "It gives an extremely simple, visually easy-to-read signal",
     "Because it's only available on professional, paid platforms",
     "Because it's extremely complex, so using it carries prestige",
     "Because it guarantees profit on every single trade"
    ],
    "e": "Supertrend gives an extremely simple, visually easy-to-read signal, which appeals to beginners."
   },
   {
    "q": "What is Supertrend's main drawback in a sideways market?",
    "o": [
     "It can give many false signals",
     "It can't be displayed at all in sideways market conditions",
     "The line automatically disappears from the chart during sideways phases",
     "No drawback; it always gives accurate signals in sideways markets too"
    ],
    "e": "Like many trend-following tools, Supertrend can give many false signals in sideways, directionless markets."
   }
  ]
 },
 "284": {
  "t": "The TRIX Indicator",
  "s": "A triple-smoothed momentum oscillator that filters out noise",
  "cards": [
   {
    "t": "What is the basic idea of TRIX?",
    "b": "<p><strong style=\"color:#CC66FF\">TRIX</strong> measures the percentage change of a triple-smoothed exponential moving average — thanks to the repeated smoothing it <strong style=\"color:#CC66FF\">filters out short-term noise very cleanly</strong>.</p>"
   },
   {
    "t": "Why is this noise filtering useful?",
    "b": "<p>Many other indicators can give <strong style=\"color:#CC66FF\">false signals</strong> on small price moves — TRIX's triple smoothing helps filter these out, giving a cleaner trend signal.</p>"
   },
   {
    "t": "How can TRIX be used in practice?",
    "b": "<p>A <strong style=\"color:#CC66FF\">crossover</strong> of the zero line often serves as a signal: above it bullish, below it bearish momentum.</p>"
   },
   {
    "t": "What is the main drawback of repeated smoothing?",
    "b": "<p>TRIX gives a <strong style=\"color:#CC66FF\">significantly lagging</strong> signal — by the time it signals, part of the move may already have happened.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is TRIX based on?",
    "o": [
     "The simple difference between two moving averages",
     "The percentage change of a triple-smoothed exponential moving average",
     "The daily value of a simple, unsmoothed moving average",
     "A simple measure of total daily trading volume"
    ],
    "e": "TRIX measures the percentage change of a triple-smoothed exponential moving average."
   },
   {
    "q": "Why is TRIX's triple smoothing useful?",
    "o": [
     "It isn't, it always weakens the indicator's accuracy",
     "It helps filter out short-term noise, giving a cleaner trend signal",
     "Because TRIX never signals any real information to the trader",
     "Because triple smoothing always speeds the signal up significantly"
    ],
    "e": "Triple smoothing helps filter out short-term noise, giving a cleaner, more reliable trend signal."
   },
   {
    "q": "How can the zero-line crossover be used with TRIX?",
    "o": [
     "It serves solely to determine the market's official opening hours",
     "Above it signals bullish momentum, below it bearish",
     "It can never be used as a signal; it's irrelevant to decisions",
     "It's only suitable for calculating average daily volume"
    ],
    "e": "A zero-line crossover often serves as a signal: above it bullish, below it bearish momentum."
   },
   {
    "q": "What is TRIX's main drawback?",
    "o": [
     "Its signal lags significantly because of the repeated smoothing",
     "No drawback; it always gives immediate, real-time signals",
     "Because TRIX can never be applied to any asset in practice",
     "Because TRIX always gives wrong, unreliable calculation results"
    ],
    "e": "TRIX gives a significantly lagging signal, since triple smoothing makes it slower to react."
   }
  ]
 },
 "288": {
  "t": "Ichimoku Chikou Span Crossovers",
  "s": "Where the lagging line intersects price history",
  "cards": [
   {
    "t": "What happens when the Chikou Span crosses past price?",
    "b": "<p>When the <strong style=\"color:#CC66FF\">Chikou Span</strong> crosses from below to above the price 26 periods earlier, it can give extra <strong style=\"color:#CC66FF\">bullish confirmation</strong>.</p>"
   },
   {
    "t": "Why is this stronger than the Chikou's position alone?",
    "b": "<p>The <strong style=\"color:#CC66FF\">moment of the crossover</strong> gives a concrete, timeable event, not just a static \"above/below\" state.</p>"
   },
   {
    "t": "Which other Ichimoku signals is it worth combining with?",
    "b": "<p>Many look at the Chikou crossover together with the <strong style=\"color:#CC66FF\">Tenkan/Kijun crossover</strong> and the cloud's position, seeking full confluence.</p>"
   },
   {
    "t": "Why is it hard to track in real time?",
    "b": "<p>The Chikou Span is a <strong style=\"color:#CC66FF\">back-projected</strong> line, which can make fast, real-time interpretation hard without practice.</p>"
   }
  ],
  "qs": [
   {
    "q": "What can it signal when the Chikou Span crosses from below to above past price?",
    "o": [
     "A strong bearish signal",
     "A bearish signal, contradicting the direction of the crossover described",
     "Nothing, crossovers never have real meaning in market analysis",
     "Extra bullish confirmation"
    ],
    "e": "When the Chikou Span crosses from below to above past price, it can give extra bullish confirmation."
   },
   {
    "q": "Why is a crossover a stronger signal than the Chikou's position alone?",
    "o": [
     "The crossover moment gives a concrete, timeable event, not a static state",
     "Because a crossover is always a weaker signal than a static position",
     "Because a crossover never relates to the Chikou Span's function",
     "It isn't, it's exactly equivalent to the static position in every case"
    ],
    "e": "The crossover moment gives a concrete, timeable event, unlike a static 'above/below' state."
   },
   {
    "q": "Which other Ichimoku signals is the Chikou crossover worth combining with?",
    "o": [
     "Only on its own, without involving other Ichimoku signals",
     "The Tenkan/Kijun crossover and the cloud's position",
     "Only daily volume, ignoring every other Ichimoku element",
     "Nothing, because Ichimoku's other elements never relate to the Chikou"
    ],
    "e": "Many look at the Chikou crossover with the Tenkan/Kijun crossover and the cloud's position, seeking full confluence."
   },
   {
    "q": "Why is the Chikou Span hard to track in real time?",
    "o": [
     "Its back-projected nature can make fast, real-time interpretation hard",
     "Because the Chikou Span can never be shown on real-time charts",
     "Because it's plotted only on the weekly chart",
     "Because it can be applied only to the monthly timeframe"
    ],
    "e": "The Chikou Span's back-projected nature can make fast, real-time interpretation hard without practice."
   }
  ]
 }
});

// ---- Part 11: lessons 290–325 ----
Object.assign(window.LESSONS_EN, {
 "290": {
  "t": "The Elder Ray Index",
  "s": "Two separate measures isolating buyers' and sellers' strength",
  "cards": [
   {
    "t": "What is the basic idea of the Elder Ray Index?",
    "b": "<p>Alexander Elder's indicator has two parts: <strong style=\"color:#CC66FF\">Bull Power</strong> (buyers' strength) and <strong style=\"color:#CC66FF\">Bear Power</strong> (sellers' strength), each measured against an EMA.</p>"
   },
   {
    "t": "How is Bull Power calculated?",
    "b": "<p>As the difference between the <strong style=\"color:#CC66FF\">day's high</strong> and the EMA — the larger it is, the stronger the buying pressure was that day.</p>"
   },
   {
    "t": "How is Bear Power calculated?",
    "b": "<p>As the difference between the <strong style=\"color:#CC66FF\">day's low</strong> and the EMA — the more negative it is, the stronger the selling pressure was.</p>"
   },
   {
    "t": "Why is measuring the two forces separately useful?",
    "b": "<p>Instead of compressing the information into a single measure, Elder Ray <strong style=\"color:#CC66FF\">shows separately</strong> how buying and selling pressure develop, giving a more nuanced picture.</p>"
   }
  ],
  "qs": [
   {
    "q": "What does the Elder Ray Index consist of?",
    "o": [
     "A tally of daily trading fees",
     "Two separate measures, Bull Power and Bear Power",
     "A single measure, with no other component in the system",
     "Just the sum of shares traded each day"
    ],
    "e": "The Elder Ray Index has two parts: Bull Power (buyers' strength) and Bear Power (sellers' strength)."
   },
   {
    "q": "How is Bull Power calculated?",
    "o": [
     "As the difference between the day's high and the EMA",
     "As the difference between the day's low and the EMA, which is how Bear Power works",
     "As the broker's exact daily commission in forints",
     "As the exact determination of the market's official opening time"
    ],
    "e": "Bull Power is calculated as the difference between the day's high and the EMA (exponential moving average)."
   },
   {
    "q": "Who developed the Elder Ray Index?",
    "o": [
     "John Bollinger",
     "Donald Lambert",
     "Alexander Elder",
     "Gerald Appel"
    ],
    "e": "The Elder Ray Index was developed by Alexander Elder, after whom the tool is named."
   },
   {
    "q": "Why is measuring buying and selling pressure separately useful?",
    "o": [
     "It gives a more nuanced, detailed picture than one combined measure",
     "Because the two forces can never differ and must be identical",
     "It isn't, a single combined measure would always be more informative",
     "Because measuring separately always gives misleading, distorted results"
    ],
    "e": "Measuring buying and selling pressure separately gives a more nuanced, detailed picture than one combined measure."
   }
  ]
 },
 "293": {
  "t": "Being Aware of Chart Pattern Failure Rates",
  "s": "Why no chart pattern is 100% reliable",
  "cards": [
   {
    "t": "What is a chart pattern's failure rate?",
    "b": "<p>The <strong style=\"color:#CC66FF\">failure rate</strong> shows in what proportion a given chart pattern <strong style=\"color:#CC66FF\">fails to play out</strong> as expected, based on historical data.</p>"
   },
   {
    "t": "Why keep this in mind for every pattern?",
    "b": "<p>Even the best patterns have a <strong style=\"color:#CC66FF\">significant, non-zero</strong> failure rate — which is why proper risk management on every single trade is critical.</p>"
   },
   {
    "t": "How can the failure rate vary by market?",
    "b": "<p>The same pattern can play out <strong style=\"color:#CC66FF\">with different reliability</strong> on different asset classes or in different market conditions — it's worth doing your own testing.</p>"
   },
   {
    "t": "What's the practical lesson?",
    "b": "<p>Never rely on any pattern <strong style=\"color:#CC66FF\">blindly</strong> — always have a predefined stop and realistic expectations about the success rate.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is a chart pattern's failure rate?",
    "o": [
     "The pattern's average duration in days",
     "The number of candles needed for the pattern to form",
     "The proportion in which the pattern doesn't play out as expected",
     "The proportion in which the pattern always plays out exactly as expected"
    ],
    "e": "The failure rate shows in what proportion a given chart pattern doesn't play out as expected."
   },
   {
    "q": "Why is it important to keep the failure rate in mind for every pattern?",
    "o": [
     "Even the best patterns have a significant failure rate, so risk management is critical",
     "It isn't, the best patterns are always 100% reliable in every case",
     "Because the failure rate never affects the quality of trading decisions",
     "Because chart patterns can never fail in real market practice"
    ],
    "e": "Even the best patterns have a significant, non-zero failure rate, so proper risk management is critical."
   },
   {
    "q": "How can the failure rate vary by market?",
    "o": [
     "It can play out with different reliability across asset classes or conditions",
     "It never varies, staying exactly the same on every market and asset class",
     "The failure rate depends solely on the broker type, nothing else",
     "It's always lower for crypto and always higher for other asset classes"
    ],
    "e": "The same pattern can play out with different reliability across asset classes or market conditions."
   },
   {
    "q": "What is the practical lesson of knowing failure rates?",
    "o": [
     "Never rely on a pattern blindly; always have a predefined stop",
     "Chart patterns are never worth using because they're all unreliable",
     "Always seek out and follow the patterns with the highest failure rate",
     "Knowing the failure rate never affects practical trading decisions"
    ],
    "e": "The lesson: never rely on any pattern blindly; always have a predefined stop and realistic expectations."
   }
  ]
 },
 "296": {
  "t": "Three Inside Up and Three Inside Down",
  "s": "The Harami pattern's confirmed, three-candle extension",
  "cards": [
   {
    "t": "What is the Three Inside Up pattern?",
    "b": "<p><strong style=\"color:#CC66FF\">Three Inside Up</strong> is a Bullish Harami followed by a <strong style=\"color:#CC66FF\">third, confirming green candle</strong> that closes above the first candle's close.</p>"
   },
   {
    "t": "Why is it stronger than the Harami alone?",
    "b": "<p>The third candle gives <strong style=\"color:#CC66FF\">concrete confirmation</strong> — exactly what earlier lessons recommended after the weak Harami signal.</p>"
   },
   {
    "t": "What is Three Inside Down?",
    "b": "<p>The <strong style=\"color:#CC66FF\">mirror image</strong> of Three Inside Up: a Bearish Harami followed by a third, confirming red candle, closing lower.</p>"
   },
   {
    "t": "Why is this pattern a good example of applying earlier knowledge?",
    "b": "<p>This pattern concretely <strong style=\"color:#CC66FF\">puts into practice</strong> the principle learned earlier: \"wait for confirmation after a weak signal\" — here the confirmation is itself part of the pattern.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the Three Inside Up pattern?",
    "o": [
     "A Bullish Harami followed by a third, confirming green candle",
     "Three green candles, each closing higher",
     "A Bearish Harami that never requires confirmation in the pattern",
     "A pattern of just one standalone candle, with no other element"
    ],
    "e": "Three Inside Up is a Bullish Harami followed by a third, confirming green candle that closes above the first candle's close."
   },
   {
    "q": "Why is Three Inside Up a stronger signal than the Harami alone?",
    "o": [
     "Because the Harami always gives false signals, Three Inside Up never does",
     "The third candle gives the pattern concrete confirmation",
     "No — the third candle adds nothing to the Harami",
     "Because the third candle always weakens the original signal rather than strengthening it"
    ],
    "e": "The third, confirming candle gives concrete confirmation — exactly what was recommended after a weak Harami signal."
   },
   {
    "q": "What is Three Inside Down?",
    "o": [
     "Exactly the same as Three Inside Up in every respect",
     "A Bullish Engulfing with a confirming green candle",
     "The mirror image of Three Inside Up: a Bearish Harami with a confirming red candle",
     "Three green candles each closing higher"
    ],
    "e": "Three Inside Down mirrors Three Inside Up: a Bearish Harami followed by a third, confirming red candle."
   },
   {
    "q": "Why is this pattern a good example of applying earlier knowledge?",
    "o": [
     "Because this pattern never relates to any concept learned earlier",
     "It concretely applies the principle 'wait for confirmation after a weak signal'",
     "It isn't, because it contradicts every principle learned earlier",
     "Because the concept of confirmation appears here for the first time, with no precedent"
    ],
    "e": "This pattern concretely applies the earlier principle: the confirmation is itself part of the pattern."
   }
  ]
 },
 "300": {
  "t": "The Chande Momentum Oscillator (CMO)",
  "s": "An RSI alternative that doesn't smooth out extremes as much",
  "cards": [
   {
    "t": "What is the basic idea of the CMO?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Chande Momentum Oscillator</strong> serves a similar purpose to the RSI but <strong style=\"color:#CC66FF\">applies no smoothing</strong> in its calculation, showing sharper swings.</p>"
   },
   {
    "t": "What scale does the CMO move on?",
    "b": "<p>The CMO moves between <strong style=\"color:#CC66FF\">-100 and +100</strong>, unlike the RSI's 0–100 scale — here the zero line is the neutral midpoint.</p>"
   },
   {
    "t": "Why can it signal more sharply than the RSI?",
    "b": "<p>Without smoothing, the CMO reacts <strong style=\"color:#CC66FF\">faster and more sharply</strong> to momentum changes, but it can also be noisier as a result.</p>"
   },
   {
    "t": "Who developed the CMO?",
    "b": "<p>It was developed by Tushar Chande, who also created <strong style=\"color:#CC66FF\">several other indicators</strong> — as an alternative approach to measuring momentum.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the CMO's main difference from the RSI?",
    "o": [
     "The CMO always reacts more slowly than the RSI in every case",
     "The CMO applies no smoothing, showing sharper swings",
     "The RSI never applies smoothing, unlike the CMO",
     "No meaningful difference; they calculate with practically the same formula"
    ],
    "e": "The CMO serves a similar purpose to the RSI but applies no smoothing, so it shows sharper swings."
   },
   {
    "q": "What scale does the CMO move on?",
    "o": [
     "A constant reading that never moves off zero",
     "Between 0 and 100, exactly like the RSI's classic scale",
     "Between -100 and +100",
     "Only positive integers, with no upper limit on the scale"
    ],
    "e": "The CMO moves on a -100 to +100 scale, unlike the RSI's 0–100 scale."
   },
   {
    "q": "Why can the CMO signal more sharply than the RSI?",
    "o": [
     "Because the CMO never reacts to any momentum change in the market",
     "Without smoothing it reacts faster and more sharply to momentum changes",
     "Because the CMO can only be calculated on the weekly timeframe",
     "It doesn't; it always shows softer, smoother movement"
    ],
    "e": "Without smoothing the CMO reacts faster and more sharply to momentum changes, though it can be noisier."
   },
   {
    "q": "Who developed the CMO?",
    "o": [
     "Martin Pring",
     "Tushar Chande",
     "Alexander Elder, who is actually better known for the Elder Ray Index",
     "Welles Wilder"
    ],
    "e": "The Chande Momentum Oscillator was developed by Tushar Chande, who also created several other indicators."
   }
  ]
 },
 "303": {
  "t": "Volume Spread Analysis (VSA) Basics",
  "s": "Reading candle body, wick and volume together",
  "cards": [
   {
    "t": "What is Volume Spread Analysis (VSA)?",
    "b": "<p><strong style=\"color:#CC66FF\">VSA</strong> analyses candle body size (spread), the close's position and <strong style=\"color:#CC66FF\">volume together</strong> to recognise the footprints of professional players.</p>"
   },
   {
    "t": "What characterises a 'No Demand' signal in VSA?",
    "b": "<p>A small-bodied, <strong style=\"color:#CC66FF\">low-volume</strong> up candle — in VSA this can signal a lack of real buying interest, suggesting a weak chance of continuation.</p>"
   },
   {
    "t": "What characterises a 'No Supply' signal in VSA?",
    "b": "<p>A small-bodied, <strong style=\"color:#CC66FF\">low-volume</strong> down candle — it can signal a lack of selling pressure, which can count as a bullish sign.</p>"
   },
   {
    "t": "Why does VSA take practice?",
    "b": "<p>VSA requires interpreting <strong style=\"color:#CC66FF\">three factors at once</strong> (body, close position, volume), which can be hard at first but improves with practice.</p>"
   }
  ],
  "qs": [
   {
    "q": "What does Volume Spread Analysis (VSA) analyse?",
    "o": [
     "Only volume, independent of price",
     "Solely moving-average crossovers",
     "Solely the daily average price, ignoring all other data",
     "Candle body size, close position and volume together"
    ],
    "e": "VSA analyses candle body size (spread), the close's position and volume together."
   },
   {
    "q": "What characterises a 'No Demand' signal in VSA?",
    "o": [
     "A small-bodied, low-volume up candle, signalling a lack of real buying interest",
     "A small-bodied, high-volume down candle, which counts as a bearish signal",
     "A large-bodied, high-volume up candle, signalling strong continuation",
     "A large-bodied, low-volume down candle, signalling selling pressure"
    ],
    "e": "'No Demand' is a small-bodied, low-volume up candle that can signal a lack of real buying interest."
   },
   {
    "q": "What characterises a 'No Supply' signal in VSA?",
    "o": [
     "A small-bodied, low-volume down candle, signalling a lack of selling pressure",
     "A large-bodied, low-volume up candle, with weak buying interest",
     "A small-bodied, high-volume up candle, which counts as a bearish signal",
     "A large-bodied, high-volume down candle, with strong selling pressure"
    ],
    "e": "'No Supply' is a small-bodied, low-volume down candle that can signal a lack of selling pressure, as a bullish sign."
   },
   {
    "q": "Why does mastering VSA take practice?",
    "o": [
     "It requires interpreting three factors (body, close position, volume) at once",
     "It doesn't, it's instantly easy for everyone to understand",
     "Because VSA is only theoretical and impossible to apply in practice",
     "Because VSA rests solely on mathematical formulas that can't be grasped without practice"
    ],
    "e": "VSA requires interpreting three factors (body, close position, volume) at once, which can be hard at first."
   }
  ]
 },
 "306": {
  "t": "Analysing the Marubozu and Doji Together",
  "s": "Why learning the two extreme candle shapes complements each other",
  "cards": [
   {
    "t": "What is the basic contrast between the Marubozu and the Doji?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Marubozu</strong> embodies complete, clear dominance (no wicks), while the <strong style=\"color:#CC66FF\">Doji</strong> embodies complete indecision (no meaningful body).</p>"
   },
   {
    "t": "Why is it useful to study the two extremes together?",
    "b": "<p>If you understand <strong style=\"color:#CC66FF\">both ends</strong> of the spectrum, it's easier to place the in-between shapes (Spinning Top, Hammer, Pin Bar) on the dominance–indecision scale.</p>"
   },
   {
    "t": "What does it mean if a Marubozu is followed by a Doji?",
    "b": "<p>A Doji appearing after a strong, one-sided candle can signal <strong style=\"color:#CC66FF\">sudden indecision</strong> — the earlier dominance may have wavered.</p>"
   },
   {
    "t": "Why does this context-based thinking matter?",
    "b": "<p>Looking at a single candle on its own isn't enough — <strong style=\"color:#CC66FF\">the relationship between neighbouring candles</strong> often gives more information than any one candle alone.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the basic contrast between the Marubozu and the Doji?",
    "o": [
     "Both show exactly the same degree of dominance in the market",
     "The Marubozu always signals indecision, the Doji always dominance",
     "No meaningful difference; they mean practically the same in every case",
     "The Marubozu embodies complete dominance, the Doji complete indecision"
    ],
    "e": "The Marubozu embodies complete, clear dominance (no wicks), the Doji complete indecision (no meaningful body)."
   },
   {
    "q": "Why is it useful to study the two extreme candle shapes together?",
    "o": [
     "In-between shapes (Spinning Top, Hammer) become easier to place on the scale",
     "It isn't, they remain completely independent, unrelated patterns",
     "Because only one is worth learning; the other would be needless",
     "Because in-between shapes never relate to the two extremes in any way"
    ],
    "e": "Understanding both ends of the spectrum makes it easier to place in-between shapes on the dominance–indecision scale."
   },
   {
    "q": "What can it mean if a Marubozu is followed by a Doji?",
    "o": [
     "Continued strong one-way dominance into the next period",
     "Always an immediate, guaranteed reversal within the next minute",
     "Nothing, the two appearing in sequence never has meaning",
     "Sudden indecision; the earlier dominance may have wavered"
    ],
    "e": "A Doji after a strong, one-sided candle (Marubozu) can signal sudden indecision, as the earlier dominance may have wavered."
   },
   {
    "q": "Why does context-based thinking matter in candlestick analysis?",
    "o": [
     "It doesn't, looking at a single candle alone is always enough",
     "Because neighbouring candles never affect each other's meaning",
     "Because every candle always means the same, regardless of context",
     "The relationship between neighbouring candles often tells more than one candle alone"
    ],
    "e": "The relationship between neighbouring candles (not just one candle alone) often gives more nuanced information about sentiment."
   }
  ]
 },
 "309": {
  "t": "The Force Index Indicator",
  "s": "Combines price change and volume into a single measure",
  "cards": [
   {
    "t": "What is the basic idea of the Force Index?",
    "b": "<p>Alexander Elder's <strong style=\"color:#CC66FF\">Force Index</strong> combines the direction and size of the price change with <strong style=\"color:#CC66FF\">volume</strong> in a simple formula, as a single number.</p>"
   },
   {
    "t": "How is it calculated?",
    "b": "<p>The formula: (today's close − yesterday's close) × <strong style=\"color:#CC66FF\">volume</strong> — a large positive value signals strong buying force, a large negative one strong selling force.</p>"
   },
   {
    "t": "Why is this combined approach useful?",
    "b": "<p>A big price change on <strong style=\"color:#CC66FF\">low volume</strong> is less convincing than the same change on high volume — the Force Index captures this difference in a single number.</p>"
   },
   {
    "t": "What is it used for in practice?",
    "b": "<p>It's often used in <strong style=\"color:#CC66FF\">smoothed form</strong> (e.g. with a 13-day EMA), both for spotting divergences and for confirming trends.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the basic idea of the Force Index?",
    "o": [
     "It combines the direction and size of the price change with volume",
     "It measures only daily volume, ignoring the price change",
     "It measures only the day-to-day change in volume",
     "It measures only the direction of the price change, ignoring volume"
    ],
    "e": "The Force Index combines the direction and size of the price change with volume in a single measure."
   },
   {
    "q": "What is the Force Index formula?",
    "o": [
     "The broker's aggregate monthly commission in forints",
     "Just the daily average price, with no other factor",
     "(today's close − yesterday's close) × volume",
     "The market's official opening time calculated to the minute"
    ],
    "e": "The Force Index formula: (today's close minus yesterday's close) multiplied by volume."
   },
   {
    "q": "Why is combining price change and volume useful?",
    "o": [
     "Because volume is always irrelevant to evaluating price change",
     "A big price change on low volume is less convincing than on high volume",
     "It isn't, volume distorts the meaning of the price change",
     "Because price change never relates to the size of volume"
    ],
    "e": "A big price change on low volume is less convincing than on high volume — the Force Index captures that."
   },
   {
    "q": "How is the Force Index often used?",
    "o": [
     "Solely for calculating the broker's commission, nothing else",
     "In smoothed form (e.g. with a 13-day EMA), to spot divergences",
     "In raw, unsmoothed form as a single daily value",
     "Always strictly raw, with no modification whatsoever"
    ],
    "e": "It's often used in smoothed form (e.g. a 13-day EMA) for spotting divergences and confirming trends."
   }
  ]
 },
 "311": {
  "t": "The Concealing Baby Swallow Pattern",
  "s": "A rare, four-candle bearish continuation pattern",
  "cards": [
   {
    "t": "What characterises the Concealing Baby Swallow?",
    "b": "<p>A rare, <strong style=\"color:#CC66FF\">four-candle bearish</strong> continuation pattern in which the last candles \"conceal\" (engulf) part of the earlier move.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"70.0\" x2=\"134.0\" y2=\"93.2\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"73.9\" width=\"16\" height=\"15.5\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"12.0\" x2=\"166.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"73.9\" width=\"16\" height=\"46.4\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Simplified illustration: a small Marubozu, then a big engulfing candle</p>"
   },
   {
    "t": "Why is this pattern rare?",
    "b": "<p>The exact, four-consecutive-candle <strong style=\"color:#CC66FF\">set of conditions</strong> is rarely met perfectly in real market data.</p>"
   },
   {
    "t": "Why know about rare patterns too?",
    "b": "<p>Although it rarely occurs, the Concealing Baby Swallow is <strong style=\"color:#CC66FF\">good practice</strong> for understanding the identification logic of more complex, multi-candle patterns.</p>"
   },
   {
    "t": "What's the practical lesson about rare patterns?",
    "b": "<p>You don't need to <strong style=\"color:#CC66FF\">actively memorise</strong> every rare pattern for trading — it's enough to know they exist, and software recognises them automatically anyway.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Concealing Baby Swallow pattern?",
    "o": [
     "Five equal-sized candles in a row, moving the same way",
     "A pattern of just one candle, with no other element at all",
     "A four-candle bearish continuation pattern",
     "A two-candle bullish continuation pattern, contradicting the description"
    ],
    "e": "The Concealing Baby Swallow is a rare, four-candle bearish continuation pattern."
   },
   {
    "q": "Why is this pattern rare in real market data?",
    "o": [
     "It isn't rare; it occurs every day on every asset without exception",
     "Because it can appear only on minute charts",
     "The exact four-candle set of conditions is rarely met perfectly",
     "Because the pattern is only theoretical and never used in practice"
    ],
    "e": "The exact, four-consecutive-candle set of conditions is rarely met perfectly in real market data."
   },
   {
    "q": "Why is it worth knowing rare patterns like this one?",
    "o": [
     "It's good practice for the identification logic of complex, multi-candle patterns",
     "Because rare patterns are always more reliable than common ones",
     "It doesn't matter; it's needless knowledge for every trader",
     "Because every rare pattern must be actively applied in trading"
    ],
    "e": "Although rare, it's good practice for understanding the identification logic of more complex, multi-candle patterns."
   },
   {
    "q": "What is the practical lesson about rare patterns?",
    "o": [
     "Build strategies only on rare patterns, not common ones",
     "Rare patterns are never worth bothering with because they're all useless",
     "Every rare pattern must be actively memorised and searched for when trading",
     "It's enough to know they exist; software recognises them automatically anyway"
    ],
    "e": "You needn't actively memorise every rare pattern — it's enough to know they exist; software recognises them anyway."
   }
  ]
 },
 "315": {
  "t": "Chaikin Money Flow (CMF)",
  "s": "Measures money flow from the close's position within the range",
  "cards": [
   {
    "t": "What is Chaikin Money Flow based on?",
    "b": "<p><strong style=\"color:#CC66FF\">CMF</strong> measures where the close sits within the daily price range, summing this <strong style=\"color:#CC66FF\">weighted by volume</strong> over several periods.</p>"
   },
   {
    "t": "What range does the CMF move in?",
    "b": "<p>The CMF can take values <strong style=\"color:#CC66FF\">between -1 and +1</strong> — a positive value signals buying pressure, a negative value selling pressure.</p>"
   },
   {
    "t": "Why does the close's position within the range matter?",
    "b": "<p>If the close is at the <strong style=\"color:#CC66FF\">top of the daily range</strong>, that signals strong buying pressure, even if price didn't move much from the open.</p>"
   },
   {
    "t": "What is it used for in practice?",
    "b": "<p>Many watch the CMF's <strong style=\"color:#CC66FF\">zero-line crossovers</strong>, or use it to look for divergence against price.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is Chaikin Money Flow (CMF) based on?",
    "o": [
     "The simple difference between open and close",
     "The close's position within the daily range, weighted by volume",
     "The product of daily volume and the daily open",
     "It measures only the daily open, ignoring all other data"
    ],
    "e": "CMF measures where the close sits within the daily range, summed weighted by volume."
   },
   {
    "q": "What range does the CMF move in?",
    "o": [
     "0 to 100, similar to the RSI's classic scale",
     "A bounded percentage from 0% to 100%",
     "-1 to +1, with a positive value meaning buying pressure",
     "Always exactly zero, a fixed value that never changes in the calculation"
    ],
    "e": "The CMF can take values between -1 and +1; positive means buying pressure, negative selling pressure."
   },
   {
    "q": "Why does it matter if the close is at the top of the daily range?",
    "o": [
     "It doesn't, the close's position never affects the CMF value",
     "It can signal strong buying pressure even if price didn't move much from the open",
     "It's only relevant when the market is officially closed that day",
     "It always gives a bearish signal, contradicting the logic of buying pressure"
    ],
    "e": "A close at the top of the daily range can signal strong buying pressure, even if price didn't move much."
   },
   {
    "q": "What can the CMF be used for in practice?",
    "o": [
     "Setting the official mandatory cap on the number of daily trades",
     "Precisely forecasting the daily close",
     "Precisely forecasting the daily target price",
     "Watching zero-line crossovers or looking for divergence"
    ],
    "e": "Many watch the CMF's zero-line crossovers or use it to look for divergence against price."
   }
  ]
 },
 "319": {
  "t": "The Klinger Volume Oscillator",
  "s": "Compares long- and short-term money flow",
  "cards": [
   {
    "t": "What is the basic idea of the Klinger Volume Oscillator?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Klinger Oscillator</strong> compares two volume-based moving averages of different periods to identify the gap between <strong style=\"color:#CC66FF\">long- and short-term money flow</strong>.</p>"
   },
   {
    "t": "What is the zero-line crossover good for with this indicator?",
    "b": "<p>Moving above/below the <strong style=\"color:#CC66FF\">zero line</strong> can signal a change in the relationship between the short- and long-term trend.</p>"
   },
   {
    "t": "How does it differ from OBV?",
    "b": "<p>While OBV gives a single <strong style=\"color:#CC66FF\">cumulative</strong> line, the Klinger rests on comparing two lines of different horizons, giving a more nuanced signal.</p>"
   },
   {
    "t": "Who developed this indicator?",
    "b": "<p>It was developed by Stephen Klinger — <strong style=\"color:#CC66FF\">hence its name</strong>, like other indicators named after their inventors.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the basic idea of the Klinger Volume Oscillator?",
    "o": [
     "It compares two moving averages of price, without volume",
     "It gives a single cumulative volume line, like OBV",
     "A single, unsmoothed ratio of price to volume",
     "It compares two volume-based moving averages of different periods"
    ],
    "e": "The Klinger Oscillator compares two volume-based moving averages of different periods."
   },
   {
    "q": "What is the zero-line crossover good for on the Klinger indicator?",
    "o": [
     "It serves solely to calculate the broker's commission",
     "It can signal a change in the short- vs long-term trend relationship",
     "Nothing, the zero line never has real meaning for this indicator",
     "It's suitable solely for determining the market's official opening hours"
    ],
    "e": "Moving above/below the zero line can signal a change in the relationship between short- and long-term trends."
   },
   {
    "q": "How does the Klinger Oscillator differ from OBV?",
    "o": [
     "OBV gives two lines, the Klinger a single cumulative line",
     "OBV always uses two lines of different horizons, like the Klinger",
     "The Klinger never relates to volume, unlike OBV",
     "OBV gives a single cumulative line; the Klinger compares two lines"
    ],
    "e": "OBV gives a single cumulative line, while the Klinger compares two lines of different horizons, giving a more nuanced signal."
   },
   {
    "q": "Who developed the Klinger Volume Oscillator?",
    "o": [
     "Tushar Chande, better known for the Chande Momentum Oscillator",
     "Marc Chaikin",
     "Joseph Granville",
     "Stephen Klinger"
    ],
    "e": "The Klinger Volume Oscillator was developed by Stephen Klinger, after whom it is named."
   }
  ]
 },
 "321": {
  "t": "The Ladder Bottom Pattern",
  "s": "A four-candle bullish pattern that ends a gradual decline",
  "cards": [
   {
    "t": "What characterises the Ladder Bottom pattern?",
    "b": "<p>Four consecutive <strong style=\"color:#CC66FF\">red candles</strong>, each with a lower close (like a \"ladder\"), followed by a <strong style=\"color:#CC66FF\">strong, upward-turning</strong> green candle.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"102.0\" y1=\"12.0\" x2=\"102.0\" y2=\"58.4\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"94.0\" y=\"23.6\" width=\"16\" height=\"29.0\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"134.0\" y1=\"52.6\" x2=\"134.0\" y2=\"93.2\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"58.4\" width=\"16\" height=\"29.0\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"87.4\" x2=\"166.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"93.2\" width=\"16\" height=\"29.0\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"198.0\" y1=\"70.0\" x2=\"198.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"190.0\" y=\"81.6\" width=\"16\" height=\"40.6\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Ladder Bottom: a gradually deepening decline, then a strong reversal</p>"
   },
   {
    "t": "What does this pattern signal?",
    "b": "<p>The Ladder Bottom can signal a <strong style=\"color:#CC66FF\">bullish reversal</strong> after the gradual, stepwise decline — the market suddenly shifts gear.</p>"
   },
   {
    "t": "How does it differ from a sharp, sudden reversal?",
    "b": "<p>The pattern also shows the process of <strong style=\"color:#CC66FF\">gradual exhaustion</strong>, not just the final turn — the \"ladder\" rungs reflect weakening selling pressure.</p>"
   },
   {
    "t": "Why does the size of the fourth candle matter?",
    "b": "<p>The <strong style=\"color:#CC66FF\">bigger and stronger</strong> the closing, upward-turning candle, the more convincing the reversal signal.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Ladder Bottom pattern?",
    "o": [
     "Four consecutive red candles, then a strong, upward-turning green candle",
     "Four green candles, then a red reversal candle",
     "A run of rising green candles capped by one red bar",
     "Four equal-sized candles in the same direction, one after another"
    ],
    "e": "The Ladder Bottom is four consecutive red candles with ever-lower closes, followed by a strong, upward-turning green candle."
   },
   {
    "q": "What does the Ladder Bottom pattern signal?",
    "o": [
     "The decline accelerating after the fourth candle",
     "A bullish reversal after the gradual, stepwise decline",
     "Bearish continuation after the stepwise decline",
     "A quickening sell-off"
    ],
    "e": "The Ladder Bottom can signal a bullish reversal after the gradual, stepwise decline, as the market suddenly shifts gear."
   },
   {
    "q": "How does the Ladder Bottom differ from a sharp, sudden reversal?",
    "o": [
     "It also shows the process of gradual exhaustion, not just the final turn",
     "No meaningful difference; they're practically the same process",
     "A sharp reversal always consists of four candles, like the Ladder Bottom",
     "The Ladder Bottom is always much sharper than a sudden reversal"
    ],
    "e": "The pattern also shows gradual exhaustion, not just the final turn; the rungs reflect weakening selling pressure."
   },
   {
    "q": "Why does the fourth candle's size matter in the Ladder Bottom?",
    "o": [
     "Because the fourth candle can never be bigger than any of the previous three",
     "Because only the first three candles count; the fourth is irrelevant",
     "The bigger and stronger it is, the more convincing the reversal signal",
     "It doesn't, the fourth candle's size never affects the signal"
    ],
    "e": "The bigger and stronger the closing, upward-turning candle, the more convincing the reversal signal."
   }
  ]
 },
 "325": {
  "t": "The Ease of Movement (EMV) Indicator",
  "s": "Measures how 'easily' price changes relative to volume",
  "cards": [
   {
    "t": "What is the basic idea of Ease of Movement?",
    "b": "<p><strong style=\"color:#CC66FF\">Ease of Movement</strong> measures how much volume a given price move required — a big move achieved on little volume counts as an \"easy\" move.</p>"
   },
   {
    "t": "What does a high EMV value signal?",
    "b": "<p>A high, positive EMV shows that price rose <strong style=\"color:#CC66FF\">easily, with little resistance</strong> — suggesting a strong, healthy trend.</p>"
   },
   {
    "t": "What does a low, near-zero EMV signal?",
    "b": "<p>A low EMV shows that <strong style=\"color:#CC66FF\">heavy volume was needed</strong> for a small move — pointing to difficult, resistant market conditions.</p>"
   },
   {
    "t": "Why is this zero-line-based analysis useful?",
    "b": "<p>EMV's movement <strong style=\"color:#CC66FF\">around the zero line</strong> helps distinguish \"healthy\" trend movement from \"struggling\", high-resistance movement.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the basic idea of Ease of Movement?",
    "o": [
     "It measures only the daily average price, ignoring other factors",
     "It measures how much volume a given price move required",
     "It measures how many days price takes to return to its average",
     "It measures how many candles a given trend took"
    ],
    "e": "Ease of Movement measures how much volume a given price move required."
   },
   {
    "q": "What does a high, positive EMV value signal?",
    "o": [
     "Price could move only with difficulty, on heavy volume",
     "Nothing, the EMV value never carries real market meaning",
     "Price rose easily with little resistance, suggesting a strong trend",
     "Difficult, resistant market conditions requiring heavy volume"
    ],
    "e": "A high, positive EMV shows price rose easily, with little resistance, suggesting a strong, healthy trend."
   },
   {
    "q": "What does a low, near-zero EMV value signal?",
    "o": [
     "Price moved easily on little volume",
     "A strong, healthy trend needing little volume to move",
     "Heavy volume was needed for a small move, pointing to difficult conditions",
     "Nothing, a low value never affects trading decisions"
    ],
    "e": "A low EMV shows heavy volume was needed for a small move, pointing to difficult, resistant conditions."
   },
   {
    "q": "Why is zero-line analysis of the EMV useful?",
    "o": [
     "It helps distinguish healthy trend movement from struggling movement",
     "Because the zero line always marks average daily volume, with no other function",
     "Because the EMV can never move around the zero line in real practice",
     "It isn't, the zero line never has meaning for this indicator"
    ],
    "e": "EMV's movement around the zero line helps distinguish healthy trend movement from struggling, high-resistance movement."
   }
  ]
 }
});

// ---- Part 12: lessons 328–363 ----
Object.assign(window.LESSONS_EN, {
 "328": {
  "t": "The Coppock Curve",
  "s": "A momentum gauge originally designed for long-term buy signals",
  "cards": [
   {
    "t": "What was the Coppock Curve's original purpose?",
    "b": "<p>Edwin Coppock originally designed the indicator for buy signals on <strong style=\"color:#CC66FF\">long-term, monthly charts</strong>, to identify turns after bear markets.</p>"
   },
   {
    "t": "What is the Coppock Curve calculated from?",
    "b": "<p>From a weighted average of two <strong style=\"color:#CC66FF\">momentum measures</strong> of different periods, then smoothed.</p>"
   },
   {
    "t": "Why is it less relevant to pure day trading?",
    "b": "<p>The original Coppock Curve was designed for the <strong style=\"color:#CC66FF\">monthly timeframe</strong> — for intraday trading its signal is too slow to be practical.</p>"
   },
   {
    "t": "Why is it still worth knowing this indicator?",
    "b": "<p>It's a good example that some tools were designed for a <strong style=\"color:#CC66FF\">specific time horizon</strong> — what's useful on one timeframe can be useless on another.</p>"
   }
  ],
  "qs": [
   {
    "q": "What was the Coppock Curve's original purpose?",
    "o": [
     "Giving buy signals on long-term monthly charts after bear markets",
     "Generating fast intraday trading signals exclusively",
     "Giving short-term, minute-level scalping signals",
     "Producing scalping cues for range-bound sessions"
    ],
    "e": "Edwin Coppock designed it for buy signals on long-term monthly charts, to identify turns after bear markets."
   },
   {
    "q": "What is the Coppock Curve calculated from?",
    "o": [
     "Solely the broker's commission, using no other data",
     "Solely daily volume, ignoring every other factor",
     "The exact length of the market's official opening hours, in minutes",
     "A smoothed weighted average of two momentum measures of different periods"
    ],
    "e": "The Coppock Curve is calculated from a weighted average of two momentum measures of different periods, then smoothed."
   },
   {
    "q": "Why is the Coppock Curve less relevant to pure day trading?",
    "o": [
     "Because the Coppock Curve can never be applied to any asset in practice",
     "Because it's restricted to digital coins alone",
     "It was designed for the monthly timeframe; its signal is too slow intraday",
     "It isn't, it's perfectly suited to intraday trading too"
    ],
    "e": "The original Coppock Curve was designed for the monthly timeframe, so its signal is too slow for intraday trading."
   },
   {
    "q": "Why is it still worth knowing the Coppock Curve?",
    "o": [
     "Because every day trader is required to use this indicator actively",
     "It's a good example that some tools were built for a specific time horizon",
     "It's useless, completely needless knowledge for every day trader",
     "Because the Coppock Curve is the only truly reliable momentum gauge"
    ],
    "e": "It's a good example that some tools were designed for a specific horizon: useful on one timeframe, useless on another."
   }
  ]
 },
 "333": {
  "t": "The Trend Intensity Index (TII)",
  "s": "Measures the statistical strength of price's deviation from a moving average",
  "cards": [
   {
    "t": "What is the basic idea of the Trend Intensity Index?",
    "b": "<p>The <strong style=\"color:#CC66FF\">TII</strong> measures what percentage of prices lie above the moving average over a given period — giving the trend a statistical strength reading.</p>"
   },
   {
    "t": "What range does the TII move in?",
    "b": "<p>On a 0–100 scale — <strong style=\"color:#CC66FF\">above 80</strong> can signal a strong uptrend, <strong style=\"color:#CC66FF\">below 20</strong> a strong downtrend.</p>"
   },
   {
    "t": "How does it differ from ADX?",
    "b": "<p>While ADX focuses on <strong style=\"color:#CC66FF\">the size of price movement</strong>, the TII looks at how many periods sit on a given side of the moving average — measuring strength from another angle.</p>"
   },
   {
    "t": "What is it used for in practice?",
    "b": "<p>It can help distinguish a <strong style=\"color:#CC66FF\">strong, consistent trend</strong> from choppy, uncertain movement, complementing other trend-strength measures.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the basic idea of the Trend Intensity Index?",
    "o": [
     "The average width of the daily price range, in points",
     "The ratio of average daily volume to the moving average",
     "It measures what percentage of prices lie above the moving average over a period",
     "It measures only daily volume, ignoring every other factor"
    ],
    "e": "The TII measures what percentage of prices lie above the moving average over a period, giving the trend a statistical strength."
   },
   {
    "q": "Which level can signal a strong uptrend on the TII?",
    "o": [
     "A TII value above 80",
     "A negative value, which in theory can never occur in a real calculation",
     "A value below 20, which would rather signal a downtrend",
     "Exactly 50, which would be the scale's neutral midpoint"
    ],
    "e": "A TII value above 80 can traditionally signal a strong uptrend."
   },
   {
    "q": "How does the TII differ from ADX?",
    "o": [
     "ADX never measures trend strength, unlike the TII",
     "ADX focuses on the size of moves, the TII on position relative to the moving average",
     "The TII measures volume, ADX measures price",
     "The TII always gives the same result as ADX in every case"
    ],
    "e": "ADX focuses on the size of price movement, while the TII looks at how many periods sit on a given side of the average."
   },
   {
    "q": "What can the TII be used for in practice?",
    "o": [
     "Precisely forecasting the daily price range",
     "Precisely forecasting when daily volume peaks occur",
     "Distinguishing a strong, consistent trend from choppy, uncertain movement",
     "Setting leverage"
    ],
    "e": "The TII can help distinguish a strong, consistent trend from choppy, uncertain movement."
   }
  ]
 },
 "338": {
  "t": "The Mass Index Indicator",
  "s": "Measures changes in range width, signalling trend reversals",
  "cards": [
   {
    "t": "What is the basic idea of the Mass Index?",
    "b": "<p>Donald Dorsey's <strong style=\"color:#CC66FF\">Mass Index</strong> measures the <strong style=\"color:#CC66FF\">widening of the range</strong> between the daily high and low, not the direction.</p>"
   },
   {
    "t": "What does the 'reversal bulge' signal?",
    "b": "<p>If the Mass Index <strong style=\"color:#CC66FF\">rises above a set threshold</strong> and then falls back below it, that can signal a potential trend reversal.</p>"
   },
   {
    "t": "Why doesn't it give direction on its own?",
    "b": "<p>The Mass Index only signals <strong style=\"color:#CC66FF\">that</strong> a reversal may be coming, not in which direction — it needs another tool to determine direction.</p>"
   },
   {
    "t": "Why is this tool less widespread?",
    "b": "<p>The Mass Index is <strong style=\"color:#CC66FF\">more complex and less intuitive</strong> than many other indicators, which limits its wider adoption.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the basic idea of the Mass Index?",
    "o": [
     "It measures price direction, like most trend-following tools",
     "It measures the widening of the daily range, not the direction",
     "It shows trend direction with a single arrow",
     "It shows trend direction and strength with a single number"
    ],
    "e": "The Mass Index measures the widening of the range between the daily high and low, not the direction."
   },
   {
    "q": "What does the 'reversal bulge' signal on the Mass Index?",
    "o": [
     "Trend strengthening, with no change of direction",
     "Nothing, the reversal bulge concept never has real meaning in analysis",
     "A potential reversal, when the index rises above a threshold then falls back",
     "A continuing one-way trend, ruling out any reversal"
    ],
    "e": "If the Mass Index rises above a set threshold and then falls back below it, that can signal a potential reversal."
   },
   {
    "q": "Why doesn't the Mass Index give direction on its own?",
    "o": [
     "Because it always clearly shows direction too, without any other tool",
     "Because the Mass Index measures only daily volume and has no other function",
     "It only signals that a reversal may come, not in which direction",
     "Because the Mass Index never relates to the concept of a trend reversal"
    ],
    "e": "The Mass Index only signals that a reversal may come, not which way, so it needs another tool."
   },
   {
    "q": "Why is the Mass Index less widespread than other indicators?",
    "o": [
     "Because the Mass Index can never be applied to any asset in practice",
     "Because it's only available on paid premium platforms, nowhere else",
     "It's more complex and less intuitive than many other indicators",
     "Because the law restricts its use on most trading platforms"
    ],
    "e": "The Mass Index is more complex and less intuitive than many other indicators, limiting its adoption."
   }
  ]
 },
 "341": {
  "t": "The Tri-Star Pattern",
  "s": "Three consecutive Dojis — a rare and strong reversal signal",
  "cards": [
   {
    "t": "What characterises the Tri-Star pattern?",
    "b": "<p>An extremely rare pattern: <strong style=\"color:#CC66FF\">three consecutive Dojis</strong>, where the middle Doji sits isolated from the other two by a gap.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"94.9\" x2=\"118.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"111.4\" width=\"16\" height=\"2.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"45.1\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"28.6\" width=\"16\" height=\"2.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"94.9\" x2=\"182.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"111.4\" width=\"16\" height=\"2.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Tri-Star: three consecutive Dojis, with the middle one standing out</p>"
   },
   {
    "t": "Why does this pattern signal a strong reversal?",
    "b": "<p>Three consecutive Dojis signal <strong style=\"color:#CC66FF\">extreme, prolonged indecision</strong> — the trend's momentum may have run out completely.</p>"
   },
   {
    "t": "Why is it rarer than a plain Doji?",
    "b": "<p>The exact conditions (three consecutive Dojis, <strong style=\"color:#CC66FF\">separated by gaps</strong>) are rarely all met at once in real market data.</p>"
   },
   {
    "t": "Why know rare patterns to understand the spectrum?",
    "b": "<p>The Tri-Star is a good example that <strong style=\"color:#CC66FF\">several weaker signals</strong> (individually uncertain Dojis) together can give a much stronger signal.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Tri-Star pattern?",
    "o": [
     "One isolated Doji on its own",
     "Four equal-sized candles in the same direction, in a row",
     "Three green candles with ever-larger bodies",
     "Three consecutive Dojis, the middle one isolated by gaps"
    ],
    "e": "The Tri-Star is an extremely rare pattern: three consecutive Dojis, with the middle one separated by gaps."
   },
   {
    "q": "Why does the Tri-Star signal a strong reversal?",
    "o": [
     "Because it's just chart decoration with no real meaning in practice",
     "It doesn't give a strong signal; traders can often ignore it",
     "Because it always signals an immediate, guaranteed trend continuation",
     "Three consecutive Dojis signal extreme, prolonged indecision"
    ],
    "e": "Three consecutive Dojis signal extreme, prolonged indecision, suggesting the trend's momentum may be exhausted."
   },
   {
    "q": "Why is the Tri-Star rarer than a plain Doji?",
    "o": [
     "Because the Tri-Star is only theoretical and never occurs in practice",
     "It isn't rarer; it's as common as a plain Doji in real markets",
     "Because the Tri-Star occurs only in forex, never in other asset classes",
     "Its exact conditions (three consecutive, gap-separated Dojis) are rarely met"
    ],
    "e": "The exact conditions (three consecutive Dojis separated by gaps) are rarely all met at once in real data."
   },
   {
    "q": "What is the Tri-Star's lesson about combining patterns?",
    "o": [
     "Combining weak signals never improves a signal's reliability",
     "Several weaker signals (individually uncertain Dojis) together can give a much stronger signal",
     "Doji patterns can never be combined with each other in real analysis",
     "One weak signal is always stronger than a combination of several"
    ],
    "e": "The Tri-Star shows that several weaker signals (individually uncertain Dojis) together can give a much stronger signal."
   }
  ]
 },
 "344": {
  "t": "The Significance of the 78.6% Fibonacci Level",
  "s": "A lesser-known but often strong retracement level",
  "cards": [
   {
    "t": "Which levels do traders focus on most?",
    "b": "<p>The most commonly cited levels are <strong style=\"color:#CC66FF\">38.2%, 50% and 61.8%</strong> — 78.6% is less well known, but still an important level.</p>"
   },
   {
    "t": "Why is 78.6% still a strong level?",
    "b": "<p>78.6% is the <strong style=\"color:#CC66FF\">square root of 61.8%</strong>, mathematically linked to the golden ratio — it can signal a deep but still within-trend retracement.</p>"
   },
   {
    "t": "What does it signal if price retraces beyond 78.6%?",
    "b": "<p>If the retracement <strong style=\"color:#CC66FF\">exceeds 78.6%</strong>, that often suggests the whole original move may be called into question, not just a correction.</p>"
   },
   {
    "t": "Why is it worth considering this level too?",
    "b": "<p>78.6% is <strong style=\"color:#CC66FF\">often the last reasonable point</strong> where a trend-follower can still sensibly look for an entry before the trend becomes invalid.</p>"
   }
  ],
  "qs": [
   {
    "q": "Which Fibonacci levels do traders focus on most?",
    "o": [
     "38.2%, 50% and 61.8%",
     "Whatever the broker charges per session",
     "Only 100%, ignoring every other retracement level entirely",
     "Only 78.6%, completely ignoring every other level"
    ],
    "e": "The most commonly cited levels are 38.2%, 50% and 61.8% — 78.6% is less well known but important."
   },
   {
    "q": "Why is 78.6% still a strong level?",
    "o": [
     "Because the broker randomly marked this level as important",
     "It's the square root of 61.8%, mathematically linked to the golden ratio",
     "Because it's always the highest possible Fibonacci level",
     "It has no mathematical basis; it's a completely arbitrary level"
    ],
    "e": "78.6% is the square root of 61.8%, linked to the golden ratio, signalling a deep but within-trend retracement."
   },
   {
    "q": "What can it signal if price retraces beyond 78.6%?",
    "o": [
     "That the correction has certainly ended",
     "The whole original move may be called into question, not just a correction",
     "Nothing, moves beyond 78.6% never have real meaning",
     "It always guarantees the trend continues, without exception"
    ],
    "e": "If the retracement exceeds 78.6%, it often suggests the whole original move may be called into question."
   },
   {
    "q": "Why is the 78.6% level worth considering?",
    "o": [
     "It's often the last reasonable point where a trend-follower can still enter",
     "Because this level always guarantees profit in every case",
     "Because it always marks the end of the trend",
     "It isn't, it's a completely needless level with no practical use"
    ],
    "e": "78.6% is often the last reasonable point where a trend-follower can still sensibly look for an entry."
   }
  ]
 },
 "346": {
  "t": "Pivot Points — The Camarilla Method",
  "s": "An alternative pivot calculation with tighter, targeted levels",
  "cards": [
   {
    "t": "What's special about the Camarilla pivot method?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Camarilla</strong> method uses a different formula from classic pivot points to calculate <strong style=\"color:#CC66FF\">eight levels</strong> that often track daily price more closely.</p>"
   },
   {
    "t": "What are Camarilla levels mainly used for?",
    "b": "<p>Many use them as <strong style=\"color:#CC66FF\">intraday, short-term</strong> bounce or breakout levels, more targeted than classic pivots.</p>"
   },
   {
    "t": "How does it differ from classic pivot points?",
    "b": "<p>Camarilla levels cluster <strong style=\"color:#CC66FF\">more tightly</strong> around the previous day's close, while classic pivots cover a wider range.</p>"
   },
   {
    "t": "Why does your own testing matter here too?",
    "b": "<p>As with every mathematical indicator, Camarilla levels can work <strong style=\"color:#CC66FF\">with different reliability on different assets</strong> — worth checking on your own data.</p>"
   }
  ],
  "qs": [
   {
    "q": "What's special about the Camarilla pivot method?",
    "o": [
     "It relies solely on daily volume, using no other price data",
     "It calculates the broker's exact daily commission in forints",
     "It uses a different formula for eight levels that track daily price more closely",
     "It uses the same formula as classic pivots, with no difference"
    ],
    "e": "The Camarilla method uses a different formula from classic pivots to calculate eight levels that often track daily price more closely."
   },
   {
    "q": "What are Camarilla levels mainly used for?",
    "o": [
     "Solely long-term monthly analysis, never intraday trading",
     "As intraday, short-term bounce or breakout levels",
     "As long-term, annual investment targets",
     "Solely for determining the broker's commission"
    ],
    "e": "Many use Camarilla levels as intraday, short-term bounce or breakout levels."
   },
   {
    "q": "How does Camarilla differ from classic pivot points?",
    "o": [
     "The Camarilla method can never be applied in real market conditions",
     "Camarilla levels cluster more tightly around the previous day's close",
     "Classic pivots are always tighter than Camarilla in every case",
     "Camarilla levels sit further out, at the edges of the daily range"
    ],
    "e": "Camarilla levels cluster more tightly around the previous day's close, while classic pivots cover a wider range."
   },
   {
    "q": "Why does your own testing matter for Camarilla levels too?",
    "o": [
     "Because the Camarilla method never works on any asset in practice",
     "The levels can work with different reliability per asset, so test them",
     "Because your own testing never improves the levels' reliability",
     "It doesn't, every mathematical indicator is always equally reliable"
    ],
    "e": "As with every mathematical indicator, Camarilla levels can vary in reliability by asset, so it's worth testing."
   }
  ]
 },
 "349": {
  "t": "Multiple Inside Bars",
  "s": "When several consecutive Inside Bars signal even stronger consolidation",
  "cards": [
   {
    "t": "What characterises a series of Inside Bars?",
    "b": "<p>Several consecutive <strong style=\"color:#CC66FF\">Inside Bars</strong>, each inside the previous one — showing an ever-narrowing price range.</p>"
   },
   {
    "t": "Why is it a stronger signal than a single Inside Bar?",
    "b": "<p>The <strong style=\"color:#CC66FF\">more consecutive</strong> Inside Bars appear, the more pent-up energy there is to be released on a breakout.</p>"
   },
   {
    "t": "How does it relate to the triangle patterns learned earlier?",
    "b": "<p>An Inside Bar series is essentially a <strong style=\"color:#CC66FF\">microscopic, candle-level</strong> consolidation, with similar logic to larger-scale triangle patterns.</p>"
   },
   {
    "t": "What should you watch for at the breakout after the series?",
    "b": "<p>As with every post-consolidation breakout, <strong style=\"color:#CC66FF\">volume confirmation</strong> matters here — false breakouts can happen here too.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises an Inside Bar series?",
    "o": [
     "Several consecutive Inside Bars, with an ever-narrowing price range",
     "A series of candles with ever-widening price ranges",
     "A single candle with a very wide price range",
     "A single standalone Inside Bar, with no other candle in the pattern"
    ],
    "e": "An Inside Bar series consists of several consecutive Inside Bars, each inside the previous, with an ever-narrowing range."
   },
   {
    "q": "Why is an Inside Bar series a stronger signal than a single Inside Bar?",
    "o": [
     "Because several Inside Bars mark the certain end of the trend",
     "Because the series always weakens the breakout's validity",
     "Because an Inside Bar series never signals any future movement",
     "The more consecutive Inside Bars appear, the more pent-up energy there is"
    ],
    "e": "The more consecutive Inside Bars appear, the more pent-up energy there is to be released on a breakout."
   },
   {
    "q": "How does an Inside Bar series relate to the triangle patterns learned earlier?",
    "o": [
     "The Inside Bar is the exclusive signal of a triangle breakout",
     "Triangle patterns never relate to any candlestick pattern",
     "It's a microscopic, candle-level consolidation with logic similar to triangles",
     "An Inside Bar series is always larger-scale than any triangle pattern"
    ],
    "e": "An Inside Bar series is essentially a microscopic, candle-level consolidation, with logic similar to larger triangle patterns."
   },
   {
    "q": "What is important to watch at the breakout after the series?",
    "o": [
     "Only the daily average price; no other factor is worth considering",
     "Volume confirmation, because false breakouts can happen here too",
     "Only the breakout direction, ignoring volume entirely",
     "Nothing, every breakout is automatically genuine and reliable"
    ],
    "e": "As with every post-consolidation breakout, volume confirmation matters, since false breakouts can occur here too."
   }
  ]
 },
 "352": {
  "t": "The Detrended Price Oscillator (DPO)",
  "s": "Removes the long-term trend to focus on cyclical movement",
  "cards": [
   {
    "t": "What is the basic idea of the DPO?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Detrended Price Oscillator</strong> deliberately <strong style=\"color:#CC66FF\">removes the long-term trend</strong> from price to focus on shorter-term, cyclical movement.</p>"
   },
   {
    "t": "Why is this approach useful?",
    "b": "<p>Removing the trend makes it easier to identify <strong style=\"color:#CC66FF\">recurring cycles</strong> that a raw price trend would obscure.</p>"
   },
   {
    "t": "Why isn't the DPO suitable for fresh, real-time signals?",
    "b": "<p>The DPO's calculation uses a <strong style=\"color:#CC66FF\">shifted-back moving average</strong>, so the latest data is missing from the end of the chart — an inherent limitation.</p>"
   },
   {
    "t": "What is it still useful for in practice?",
    "b": "<p>It's a useful tool for analysing <strong style=\"color:#CC66FF\">past cycle length</strong>, which can help estimate when a future turn might come.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the basic idea of the Detrended Price Oscillator (DPO)?",
    "o": [
     "Highlighting the long-term trend while dropping short cycles",
     "It emphasises the long-run trend and discards the cycles",
     "It amplifies the long-term trend, leaving out the cycles",
     "It deliberately removes the long-term trend to focus on cyclical movement"
    ],
    "e": "The DPO deliberately removes the long-term trend from price to focus on shorter-term, cyclical movement."
   },
   {
    "q": "Why is removing the trend useful for the DPO?",
    "o": [
     "Because removing the trend never affects how visible the cycles are",
     "Because it makes the long-term trend more visible",
     "Because the DPO always shows the same regardless of the trend",
     "Recurring cycles that the raw trend would hide become easier to spot"
    ],
    "e": "Removing the trend makes it easier to identify recurring cycles that a raw price trend would obscure."
   },
   {
    "q": "Why isn't the DPO suitable for fresh, real-time signals?",
    "o": [
     "Because the DPO can only be applied on the weekly timeframe",
     "It is, it always gives immediate, real-time signals in every case",
     "It uses a shifted-back moving average, so the latest data is missing at the chart's end",
     "Because the DPO never uses a moving average in its calculation"
    ],
    "e": "The DPO's calculation uses a shifted-back moving average, so the latest data is missing at the chart's end."
   },
   {
    "q": "What can the DPO be used for in practice?",
    "o": [
     "Confirming the direction of the long-term trend",
     "Measuring trend strength",
     "Analysing past cycle length, helping estimate a future turn",
     "Forecasting daily volume"
    ],
    "e": "The DPO is useful for analysing past cycle length, which can help estimate when a future turn might come."
   }
  ]
 },
 "354": {
  "t": "Upside/Downside Gap Two Crows",
  "s": "A two-candle pattern after a gap that questions the breakout",
  "cards": [
   {
    "t": "What characterises the Upside Gap Two Crows pattern?",
    "b": "<p>After an upward gap come <strong style=\"color:#CC66FF\">two red candles</strong>, where the second extends into the first but doesn't fully fill the gap.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"62.4\" x2=\"134.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"72.5\" width=\"16\" height=\"50.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"12.0\" x2=\"166.0\" y2=\"72.5\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"22.1\" width=\"16\" height=\"45.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Simplified illustration: an upward gap, then two consecutive red candles</p>"
   },
   {
    "t": "What does this pattern signal?",
    "b": "<p>The pattern <strong style=\"color:#CC66FF\">questions</strong> whether the original upward gap was genuine — the two red candles suggest weakening buying strength.</p>"
   },
   {
    "t": "Why does the gap's context matter for this pattern?",
    "b": "<p>Without that gap, the two red candles <strong style=\"color:#CC66FF\">would be less significant on their own</strong> — the context gives the pattern its real weight.</p>"
   },
   {
    "t": "Which principle learned earlier does this pattern relate to?",
    "b": "<p>This pattern is one concrete appearance of the <strong style=\"color:#CC66FF\">gap-fill theory</strong> learned earlier, where traders watch whether the gap gets filled.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Upside Gap Two Crows pattern?",
    "o": [
     "Three green candles after an upward gap",
     "Two green candles after a downward gap, contradicting the description",
     "A pair of green candles following a gap down",
     "Two red candles after an upward gap, the second extending into the first"
    ],
    "e": "Upside Gap Two Crows is two red candles after an upward gap, the second extending into the first without filling the gap."
   },
   {
    "q": "What does the Upside Gap Two Crows pattern signal?",
    "o": [
     "It questions the upward gap's validity, with weakening buying strength",
     "An assured further climb in the coming sessions",
     "Confirmation of the upward gap and strong buying pressure",
     "A certain continuation of the uptrend"
    ],
    "e": "The pattern questions the original gap's validity, as the two red candles suggest weakening buying strength."
   },
   {
    "q": "Why does the gap's context matter for this pattern?",
    "o": [
     "It doesn't, the signal would be just as strong without the gap",
     "Because the gap never affects the pattern's real meaning",
     "Without the gap, the two red candles would be less significant on their own",
     "Because the gap always weakens the pattern's signal, never strengthens it"
    ],
    "e": "Without the gap, the two red candles would be less significant; the context gives the pattern its weight."
   },
   {
    "q": "Which principle learned earlier does this pattern relate to?",
    "o": [
     "The R-multiple concept",
     "Dow Theory",
     "Elliott Wave Theory",
     "Gap-fill theory"
    ],
    "e": "This pattern is one concrete appearance of the gap-fill theory learned earlier, watching whether the gap fills."
   }
  ]
 },
 "358": {
  "t": "The Qstick Indicator",
  "s": "A simple measure that sums up the direction of candle bodies",
  "cards": [
   {
    "t": "What is the basic idea of Qstick?",
    "b": "<p><strong style=\"color:#CC66FF\">Qstick</strong> simply calculates a <strong style=\"color:#CC66FF\">moving average</strong> of the differences between close and open — showing the average direction of candle bodies.</p>"
   },
   {
    "t": "What does a positive Qstick value signal?",
    "b": "<p>A positive value shows that recently there have been <strong style=\"color:#CC66FF\">more/bigger green candles</strong> than red ones — suggesting bullish sentiment.</p>"
   },
   {
    "t": "How does it differ from moving averages?",
    "b": "<p>Qstick doesn't smooth <strong style=\"color:#CC66FF\">price itself</strong> but the direction of candle bodies — showing market sentiment from another angle.</p>"
   },
   {
    "t": "What is it used for in practice?",
    "b": "<p>A <strong style=\"color:#CC66FF\">crossover</strong> of the zero line can serve as a signal, like other momentum-based tools.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the basic idea of Qstick?",
    "o": [
     "The average difference between the daily high and low",
     "A moving average of wick lengths",
     "The average length of upper and lower wicks",
     "A moving average of close-minus-open differences, showing candle body direction"
    ],
    "e": "Qstick calculates a moving average of close-minus-open differences, showing the average direction of candle bodies."
   },
   {
    "q": "What does a positive Qstick value signal?",
    "o": [
     "More/bigger red candles recently, suggesting bearish sentiment",
     "More/bigger green candles recently, suggesting bullish sentiment",
     "Nothing, the Qstick value never has real meaning in the market",
     "A predominance of red bodies and a bearish mood"
    ],
    "e": "A positive Qstick value shows more/bigger green candles than red recently, suggesting bullish sentiment."
   },
   {
    "q": "How does Qstick differ from classic moving averages?",
    "o": [
     "Moving averages never smooth any data, unlike Qstick",
     "Qstick smooths price, the moving average smooths candle bodies",
     "Qstick always gives the same result as any moving average",
     "It smooths the direction of candle bodies rather than price, giving another view"
    ],
    "e": "Qstick smooths the direction of candle bodies rather than price itself, showing sentiment from another angle."
   },
   {
    "q": "What can Qstick be used for in practice?",
    "o": [
     "Watching zero-line crossovers, like other momentum tools",
     "Measuring volatility",
     "Precisely forecasting the end of the trend",
     "It measures the length of candle wicks"
    ],
    "e": "A Qstick zero-line crossover can serve as a signal, like other momentum-based tools."
   }
  ]
 },
 "362": {
  "t": "The Vortex Indicator",
  "s": "Two lines measuring positive and negative trend movement separately",
  "cards": [
   {
    "t": "What is the Vortex Indicator based on?",
    "b": "<p>It consists of two lines: <strong style=\"color:#CC66FF\">VI+</strong> (positive trend movement) and <strong style=\"color:#CC66FF\">VI-</strong> (negative trend movement), measuring direction separately.</p>"
   },
   {
    "t": "What does a VI+/VI- crossover signal?",
    "b": "<p>If <strong style=\"color:#CC66FF\">VI+ moves above</strong> VI-, that can be a bullish signal; the reverse bearish — like other two-line systems.</p>"
   },
   {
    "t": "Why is it called 'vortex'?",
    "b": "<p>Its inventor drew inspiration from <strong style=\"color:#CC66FF\">vortex motion in nature</strong>, where two forces spin around each other in opposite directions.</p>"
   },
   {
    "t": "What is it used for in practice?",
    "b": "<p>Many treat the crossover as an early <strong style=\"color:#CC66FF\">signal</strong> of a trend change, combining it with other tools to increase reliability.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the Vortex Indicator based on?",
    "o": [
     "A single cumulative line, with no other component in the system",
     "Two lines: VI+ (positive trend movement) and VI- (negative trend movement)",
     "A single line showing the direction of volume",
     "One line that plots volume alone"
    ],
    "e": "The Vortex Indicator has two lines, VI+ (positive trend movement) and VI- (negative trend movement), measuring direction separately."
   },
   {
    "q": "What does a VI+/VI- crossover signal?",
    "o": [
     "If VI+ moves above VI-, it can be bullish; the reverse bearish",
     "Only rising volatility, with no direction",
     "Nothing, crossovers never have real meaning for this indicator",
     "Falling volatility, with no direction"
    ],
    "e": "If VI+ moves above VI-, that can be bullish; the reverse bearish, like other two-line systems."
   },
   {
    "q": "Why is this indicator called 'vortex'?",
    "o": [
     "Because its inventor happened to be called Vortex",
     "Because the indicator applies only to swirling markets",
     "Its inventor drew inspiration from vortex motion in nature",
     "Because the word Vortex comes from the broker's official product name"
    ],
    "e": "Its inventor drew inspiration from natural vortex motion, where two forces spin around each other in opposite directions."
   },
   {
    "q": "What can the Vortex Indicator be used for in practice?",
    "o": [
     "Solely for spotting volume divergence",
     "Predicting how much will trade each day",
     "Calculating the daily price range",
     "As an early trend-change signal, combined with other tools for reliability"
    ],
    "e": "Many treat the VI+/VI- crossover as an early trend-change signal, combined with other tools for reliability."
   }
  ]
 },
 "363": {
  "t": "The Homing Pigeon Pattern",
  "s": "The Harami's relative where both candles are red",
  "cards": [
   {
    "t": "What characterises the Homing Pigeon pattern?",
    "b": "<p>Two <strong style=\"color:#CC66FF\">red candles</strong> in a downtrend, where the second, smaller candle's body sits inside the first's body — both pointing the same way.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"12.0\" x2=\"134.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"22.5\" width=\"16\" height=\"94.9\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"75.3\" x2=\"166.0\" y2=\"122.7\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"85.8\" width=\"16\" height=\"26.4\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Homing Pigeon: two red candles, the second inside the first</p>"
   },
   {
    "t": "How does it differ from the classic (Bullish) Harami?",
    "b": "<p>The classic Bullish Harami consists of <strong style=\"color:#CC66FF\">opposite-coloured</strong> candles — both Homing Pigeon candles are red, yet it can still give a bullish signal.</p>"
   },
   {
    "t": "What does the Homing Pigeon signal?",
    "b": "<p>Although both candles are red, it can signal <strong style=\"color:#CC66FF\">fading downward momentum</strong> — the second, smaller red candle shows less selling pressure.</p>"
   },
   {
    "t": "Why does confirmation matter here too?",
    "b": "<p>As with most Harami-type patterns, it counts as a <strong style=\"color:#CC66FF\">weaker signal</strong> on its own and needs confirmation.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Homing Pigeon pattern?",
    "o": [
     "A single long red candle with no wicks",
     "Two green candles in an uptrend, contradicting the bearish context",
     "Two green candles in an uptrend, the second larger",
     "Two red candles in a downtrend, the second smaller and inside the first's body"
    ],
    "e": "The Homing Pigeon is two red candles in a downtrend, the second, smaller one's body inside the first's."
   },
   {
    "q": "How does the Homing Pigeon differ from the classic Bullish Harami?",
    "o": [
     "The Bullish Harami has opposite-coloured candles; both Homing Pigeon candles are red",
     "Both Homing Pigeon candles are green",
     "The Homing Pigeon always has a bigger body than any Harami",
     "The Bullish Harami never actually occurs in real market practice"
    ],
    "e": "The classic Bullish Harami has opposite-coloured candles, while both Homing Pigeon candles are red, yet it can still be bullish."
   },
   {
    "q": "What can the Homing Pigeon pattern signal?",
    "o": [
     "Fading downward momentum, as the smaller second candle shows less selling pressure",
     "The start of a new, strong selling wave",
     "A strengthening downtrend",
     "An accelerating fall and growing selling pressure"
    ],
    "e": "The Homing Pigeon can signal fading downward momentum, since the smaller second red candle shows less selling pressure."
   },
   {
    "q": "Why does confirmation matter for the Homing Pigeon too?",
    "o": [
     "Because the Homing Pigeon always gives a false signal and should always be ignored",
     "Because confirmation always weakens the original signal, never strengthens it",
     "Like most Harami-type patterns, it counts as a weaker signal on its own",
     "Because the Homing Pigeon is always a strong, standalone signal"
    ],
    "e": "Like most Harami-type patterns, the Homing Pigeon counts as a weaker signal on its own and needs confirmation."
   }
  ]
 }
});

// ---- Part 13: lessons 368–406 ----
Object.assign(window.LESSONS_EN, {
 "368": {
  "t": "The Percentage Price Oscillator (PPO)",
  "s": "A percentage-based, comparable version of the MACD",
  "cards": [
   {
    "t": "What is the basic idea of the PPO?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Percentage Price Oscillator</strong> is similar to the MACD but expresses the difference between the two moving averages <strong style=\"color:#CC66FF\">as a percentage</strong>, not in raw price terms.</p>"
   },
   {
    "t": "Why is expressing it as a percentage useful?",
    "b": "<p>The PPO makes momentum strength <strong style=\"color:#CC66FF\">comparable</strong> across assets with different prices — the MACD's raw value isn't suited to this.</p>"
   },
   {
    "t": "Why can't the MACD be compared directly between two different assets?",
    "b": "<p>The MACD values of a $10 and a $1,000 asset are <strong style=\"color:#CC66FF\">not comparable</strong> in raw terms — the PPO solves this with its percentage expression.</p>"
   },
   {
    "t": "What is the PPO used for in practice?",
    "b": "<p>It's useful when you want to compare <strong style=\"color:#CC66FF\">the momentum of several assets</strong> to see which shows a relatively stronger trend.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the basic idea of the PPO?",
    "o": [
     "A MACD variant that considers only volume",
     "A percentage version of the RSI",
     "An absolute, point-based version of the MACD",
     "Like the MACD, but expressing the gap between two moving averages as a percentage"
    ],
    "e": "The PPO is similar to the MACD but expresses the difference between the two moving averages as a percentage, not in raw price."
   },
   {
    "q": "Why is the percentage expression useful in the PPO?",
    "o": [
     "Because it always makes signals faster than the MACD's",
     "Because the raw value is always more accurate than a percentage",
     "Because a percentage expression never relates to measuring momentum",
     "It makes momentum strength comparable across assets with different prices"
    ],
    "e": "The percentage expression makes momentum strength comparable across differently priced assets, which the raw MACD can't."
   },
   {
    "q": "Why can't the MACD be compared directly between two different assets?",
    "o": [
     "Because the MACD can never be calculated for differently priced assets",
     "It can, the MACD always moves on the same scale for every asset",
     "Because the MACD applies only to a single asset, never for comparison",
     "The MACD values of a $10 and a $1,000 asset aren't comparable in raw terms"
    ],
    "e": "The MACD values of a $10 and a $1,000 asset aren't comparable in raw terms, because they depend on absolute price."
   },
   {
    "q": "What can the PPO be used for in practice?",
    "o": [
     "Calculating the exact entry time",
     "Choosing the order type",
     "Comparing several assets' momentum to see which trend is relatively stronger",
     "Calculating the optimal amount of leverage"
    ],
    "e": "The PPO is useful for comparing several assets' momentum to see which shows a relatively stronger trend."
   }
  ]
 },
 "371": {
  "t": "The Relative Vigor Index (RVI)",
  "s": "Measures the close's strength relative to the open, smoothed",
  "cards": [
   {
    "t": "What is the basic idea of the Relative Vigor Index?",
    "b": "<p>The <strong style=\"color:#CC66FF\">RVI</strong> measures how strongly price closes relative to the open within the daily range, in smoothed form.</p>"
   },
   {
    "t": "Why is it similar to the Stochastic learned earlier?",
    "b": "<p>Both measure the close's <strong style=\"color:#CC66FF\">position</strong> within a range — the RVI looks at the open-to-close difference, the Stochastic at the high-low range.</p>"
   },
   {
    "t": "What does an RVI signal-line crossover indicate?",
    "b": "<p>The RVI's <strong style=\"color:#CC66FF\">signal-line crossover</strong> plays a similar role to the MACD's signal line — it can give entry/exit signals.</p>"
   },
   {
    "t": "Why is it called 'vigor'?",
    "b": "<p>The name tries to capture the market's <strong style=\"color:#CC66FF\">\"momentum\", its vitality</strong> — how decisively it's moving in a given direction.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the basic idea of the Relative Vigor Index?",
    "o": [
     "It measures the width of the daily price range",
     "It measures daily volume relative to average",
     "It measures how strongly price closes relative to the open, in smoothed form",
     "The ratio of today's volume to yesterday's"
    ],
    "e": "The RVI measures how strongly price closes relative to the open within the daily range, in smoothed form."
   },
   {
    "q": "How is the RVI similar to the Stochastic learned earlier?",
    "o": [
     "There's no meaningful similarity; both rest on completely independent logic",
     "Both measure the close's position within a range, with different reference points",
     "The Stochastic looks solely at the open-close difference, like the RVI",
     "The RVI never measures the close's position, unlike the Stochastic"
    ],
    "e": "Both measure the close's position within a range; the RVI uses the open-close difference, the Stochastic the high-low range."
   },
   {
    "q": "What does an RVI signal-line crossover indicate?",
    "o": [
     "Peak volatility",
     "Peak daily volume",
     "It plays a role like the MACD's signal line, giving entry/exit signals",
     "A sudden surge in volume"
    ],
    "e": "An RVI signal-line crossover plays a role like the MACD's signal line and can give entry/exit signals."
   },
   {
    "q": "Why is the RVI called 'vigor'?",
    "o": [
     "Because the RVI applies only to healthcare-related markets",
     "Because a brokerage trademarked the word 'vigor'",
     "Because the inventor picked the word at random, with no meaning",
     "The name tries to capture the market's momentum, its vitality"
    ],
    "e": "The name tries to capture the market's momentum, its vitality — how decisively it moves in a direction."
   }
  ]
 },
 "374": {
  "t": "The Kicking Pattern — The Marubozu Gap Version",
  "s": "Two Marubozus separated by a gap — an extremely strong signal",
  "cards": [
   {
    "t": "What characterises the Kicking pattern?",
    "b": "<p>Two <strong style=\"color:#CC66FF\">Marubozu candles</strong> (wickless bodies showing clear dominance), separated from each other by a <strong style=\"color:#CC66FF\">gap</strong>.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"12.0\" x2=\"134.0\" y2=\"73.9\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"27.5\" width=\"16\" height=\"38.7\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"66.1\" x2=\"166.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"120.3\" width=\"16\" height=\"2.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Kicking: two opposite-coloured Marubozus separated by a gap</p>"
   },
   {
    "t": "Why is it an extremely strong signal?",
    "b": "<p>The Kicking pattern is similar to the <strong style=\"color:#CC66FF\">Kicker pattern</strong> learned earlier, but its Marubozu-shaped candles show an even <strong style=\"color:#CC66FF\">cleaner, clearer</strong> dominance.</p>"
   },
   {
    "t": "How does it differ from the plain Kicker?",
    "b": "<p>A plain Kicker's candles can have small wicks — in the Kicking pattern the <strong style=\"color:#CC66FF\">Marubozu shape</strong> (zero wicks) is a stricter condition.</p>"
   },
   {
    "t": "Why is it rarer than the plain Kicker?",
    "b": "<p>Because of the <strong style=\"color:#CC66FF\">stricter conditions</strong> (both candles Marubozu), the Kicking pattern appears in perfect form less often in real market data.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Kicking pattern?",
    "o": [
     "Two Doji candles at the same close",
     "Two candles with completely different body sizes and no wicks at all",
     "Two small-bodied candles with no gap",
     "Two Marubozu candles separated by a gap"
    ],
    "e": "The Kicking pattern is two Marubozu candles (wickless, clearly dominant bodies) separated by a gap."
   },
   {
    "q": "Why is the Kicking pattern an extremely strong signal?",
    "o": [
     "Because it always gives a weaker signal than the plain Kicker",
     "Because the pattern rarely appears, but always gives a false signal",
     "Its Marubozu candles show even cleaner, clearer dominance than the Kicker",
     "Because the Kicking pattern is made of wicked candles"
    ],
    "e": "The Kicking pattern is like the Kicker learned earlier, but its Marubozu candles show even cleaner, clearer dominance."
   },
   {
    "q": "How does Kicking differ from the plain Kicker pattern?",
    "o": [
     "The plain Kicker never actually occurs in real market practice",
     "The Kicking pattern is always smaller than any Kicker pattern",
     "A Kicker's candles can have small wicks; Kicking strictly requires the Marubozu shape",
     "The Kicking pattern requires candles with wicks"
    ],
    "e": "A plain Kicker's candles can have small wicks, while Kicking strictly requires the Marubozu shape (zero wicks)."
   },
   {
    "q": "Why is Kicking rarer than the plain Kicker?",
    "o": [
     "Because the Kicking pattern is only theoretical and never occurs in practice",
     "Its stricter conditions (both candles Marubozu) mean it appears perfectly less often",
     "It isn't rarer; it's as common as the plain Kicker in real markets",
     "Because Kicking occurs only in forex, never in other asset classes"
    ],
    "e": "Because of its stricter conditions (both candles Marubozu), the Kicking pattern appears in perfect form less often in real data."
   }
  ]
 },
 "378": {
  "t": "The Fisher Transform Indicator",
  "s": "Brings price closer to a normal distribution, giving sharper signals",
  "cards": [
   {
    "t": "What is the basic idea of the Fisher Transform?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Fisher Transform</strong> mathematically transforms price to bring it closer to a <strong style=\"color:#CC66FF\">normal distribution</strong>, giving sharper, clearer highs and lows.</p>"
   },
   {
    "t": "Why are sharper highs/lows useful?",
    "b": "<p>Sharper signals give <strong style=\"color:#CC66FF\">more easily identifiable</strong> turning points than raw price or other smoothed indicators.</p>"
   },
   {
    "t": "What signal does the Fisher Transform's signal line give?",
    "b": "<p>A <strong style=\"color:#CC66FF\">signal-line crossover</strong> plays a similar role to other momentum oscillators — it can give entry/exit signals.</p>"
   },
   {
    "t": "Why do many warn about the Fisher Transform's extreme signals?",
    "b": "<p>Because of its sharper signals, the Fisher Transform <strong style=\"color:#CC66FF\">reacts quickly</strong>, which can also produce more false signals in volatile markets.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the basic idea of the Fisher Transform?",
    "o": [
     "It projects price onto a log scale without changing its distribution",
     "It mathematically transforms price, bringing it closer to a normal distribution",
     "A simple, unweighted smoothing of price",
     "A simple moving average of price, rounded"
    ],
    "e": "The Fisher Transform mathematically transforms price to bring it closer to a normal distribution, giving sharper highs and lows."
   },
   {
    "q": "Why are sharper highs/lows useful in the Fisher Transform?",
    "o": [
     "Because sharper signals never relate to identifying turning points",
     "Because the Fisher Transform always reacts more slowly than any other indicator",
     "They give more easily identifiable turning points than raw price",
     "Because false signals then disappear completely"
    ],
    "e": "Sharper signals give more easily identifiable turning points than raw price or other smoothed indicators."
   },
   {
    "q": "What does a Fisher Transform signal-line crossover indicate?",
    "o": [
     "Only trend strength, with no entry signal",
     "Price's deviation from a normal distribution, with no entry signal",
     "It plays a role like other momentum oscillators, giving entry/exit signals",
     "The trend's definitive end"
    ],
    "e": "A signal-line crossover plays a role like other momentum oscillators and can give entry/exit signals."
   },
   {
    "q": "Why do many warn about the Fisher Transform's extreme signals?",
    "o": [
     "Because extreme signals are always guaranteed accurate, without exception",
     "Because extreme signals always show the best entry point, without exception",
     "Because the Fisher Transform never gives extreme signals in any conditions",
     "Its sharper signals react fast, so false signals can occur more in volatile markets"
    ],
    "e": "Because of its sharper signals the Fisher Transform reacts quickly, which can produce more false signals in volatile markets."
   }
  ]
 },
 "382": {
  "t": "The Deliberation Pattern",
  "s": "A rising run where the third candle signals momentum running out",
  "cards": [
   {
    "t": "What characterises the Deliberation pattern?",
    "b": "<p>Two <strong style=\"color:#CC66FF\">strong, rising green candles</strong>, then a third green candle with a much <strong style=\"color:#CC66FF\">smaller body</strong>, signalling fading momentum.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"64.2\" x2=\"118.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"70.0\" width=\"16\" height=\"52.2\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"17.8\" x2=\"150.0\" y2=\"75.8\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"23.6\" width=\"16\" height=\"46.4\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"12.0\" x2=\"182.0\" y2=\"41.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"23.6\" width=\"16\" height=\"11.6\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Deliberation: two strong candles, then a smaller, weakening third</p>"
   },
   {
    "t": "Why is this pattern called 'deliberation'?",
    "b": "<p>The third, smaller candle suggests the market is <strong style=\"color:#CC66FF\">\"deliberating\"</strong>, becoming unsure about further gains, even before any actual reversal happens.</p>"
   },
   {
    "t": "How does it differ from the Evening Star?",
    "b": "<p>The Evening Star ends with a <strong style=\"color:#CC66FF\">clear bearish candle</strong>; Deliberation only signals weakening, not necessarily a reversal — a subtler, earlier warning.</p>"
   },
   {
    "t": "What should you do after a Deliberation pattern?",
    "b": "<p>Since it's only a <strong style=\"color:#CC66FF\">warning sign</strong>, not a strong reversal signal, treat it with extra caution, but don't necessarily go short right away.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Deliberation pattern?",
    "o": [
     "A trio of green bars that keep growing",
     "Three red candles, each with a larger body",
     "Two strong rising green candles, then a third green candle with a much smaller body",
     "Two strong falling red candles, then a third candle with a much larger body"
    ],
    "e": "Deliberation is two strong rising green candles, then a third green candle with a much smaller body, signalling fading momentum."
   },
   {
    "q": "Why is this pattern called 'deliberation'?",
    "o": [
     "Because such a run never shows up on real charts",
     "Because the pattern always means an immediate, unthinking reversal",
     "The third, smaller candle suggests the market is becoming unsure about further gains",
     "Because the broker chose the name at random, with no meaning"
    ],
    "e": "The third, smaller candle suggests the market is 'deliberating', becoming unsure about further gains."
   },
   {
    "q": "How does Deliberation differ from the Evening Star?",
    "o": [
     "Deliberation always ends with a strong bearish candle",
     "Deliberation is always a stronger signal than the Evening Star",
     "The Evening Star never signals a reversal, unlike Deliberation",
     "The Evening Star ends with a clear bearish candle; Deliberation only signals weakening"
    ],
    "e": "The Evening Star ends with a clear bearish candle, while Deliberation only signals weakening — a subtler, earlier warning."
   },
   {
    "q": "What should you do after a Deliberation pattern?",
    "o": [
     "Go short immediately with a full stake, because a reversal is guaranteed",
     "Treat it with extra caution, but don't necessarily short right away",
     "Immediately double the long position, as the pattern signals bullish continuation",
     "Ignore it completely, because the pattern never carries real meaning"
    ],
    "e": "Since it's only a warning sign, not a strong reversal signal, treat it with extra caution but don't necessarily short at once."
   }
  ]
 },
 "384": {
  "t": "The Chandelier Exit",
  "s": "An ATR-based trailing stop measured from the highest/lowest point",
  "cards": [
   {
    "t": "What is the basic idea of the Chandelier Exit?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Chandelier Exit</strong> is a trailing-stop technique that measures the ATR-based stop distance from the <strong style=\"color:#CC66FF\">highest (or lowest) point</strong> reached since the position was opened.</p>"
   },
   {
    "t": "How does it differ from a simple ATR trailing stop?",
    "b": "<p>A plain ATR trailing stop may measure from the <strong style=\"color:#CC66FF\">current price</strong>; the Chandelier Exit specifically from the <strong style=\"color:#CC66FF\">peak</strong> — protecting accumulated profit.</p>"
   },
   {
    "t": "Why is it called 'Chandelier'?",
    "b": "<p>The concept resembles a <strong style=\"color:#CC66FF\">chandelier hanging</strong> from the ceiling (the highest point) — the stop always \"hangs down\" a fixed distance from the peak.</p>"
   },
   {
    "t": "What is it used for in practice?",
    "b": "<p>It's often applied in <strong style=\"color:#CC66FF\">trend-following strategies</strong> to protect profits while still giving the trend room to continue.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the basic idea of the Chandelier Exit?",
    "o": [
     "An ATR-based trailing stop measured from the high/low reached since entry",
     "A fixed-distance stop measured from the current price, with no other reference",
     "A fixed percentage stop measured from the entry price",
     "A fixed, point-based stop measured from the entry price"
    ],
    "e": "The Chandelier Exit is a trailing stop measuring the ATR-based distance from the highest (or lowest) point since entry."
   },
   {
    "q": "How does the Chandelier Exit differ from a simple ATR trailing stop?",
    "o": [
     "No meaningful difference; they're practically the same technique",
     "A plain ATR stop measures from current price, the Chandelier Exit from the peak",
     "The Chandelier Exit never uses ATR, unlike a plain trailing stop",
     "A plain ATR trailing stop always measures specifically from the peak"
    ],
    "e": "A plain ATR trailing stop may measure from current price; the Chandelier Exit specifically from the peak, protecting profit."
   },
   {
    "q": "Why is this technique called 'Chandelier'?",
    "o": [
     "Because a lighting company sponsored the indicator",
     "It resembles a chandelier hanging from the ceiling; the stop hangs down from the peak",
     "Because the Chandelier Exit applies only to home-furnishing markets",
     "Because its inventor happened to be called Chandelier"
    ],
    "e": "The concept resembles a chandelier hanging from the ceiling (the high) — the stop always hangs a fixed distance below the peak."
   },
   {
    "q": "What is the Chandelier Exit used for in practice?",
    "o": [
     "Solely for entering in sideways markets",
     "Pinpointing entries in sideways markets",
     "In trend-following strategies, protecting profit while giving the trend room",
     "Calculating position size"
    ],
    "e": "It's often used in trend-following strategies to protect profits while giving the trend room to continue."
   }
  ]
 },
 "388": {
  "t": "The Balance of Power (BOP) Indicator",
  "s": "A simple measure of buyers' and sellers' strength directly",
  "cards": [
   {
    "t": "What is the basic idea of Balance of Power?",
    "b": "<p><strong style=\"color:#CC66FF\">BOP</strong> divides the difference between close and open by the full daily range — a simple, direct measure of buyers'/sellers' strength.</p>"
   },
   {
    "t": "What range does BOP move in?",
    "b": "<p>Typically <strong style=\"color:#CC66FF\">between -1 and +1</strong> — a positive value signals buyer dominance, a negative one seller dominance.</p>"
   },
   {
    "t": "How does it differ from the CMF learned earlier?",
    "b": "<p>BOP <strong style=\"color:#CC66FF\">doesn't use volume</strong>, only price levels — simpler, but giving a less complete picture than volume-based measures.</p>"
   },
   {
    "t": "What is it used for in practice?",
    "b": "<p>Many use it <strong style=\"color:#CC66FF\">in smoothed form</strong> (with a moving average), watching zero-line crossovers, like other momentum tools.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the basic idea of Balance of Power?",
    "o": [
     "It divides the close-minus-open difference by the full daily range",
     "The simple difference between buying and selling volume",
     "The ratio of the number of buy and sell orders",
     "It divides daily volume by the number of candles"
    ],
    "e": "BOP divides the close-minus-open difference by the full daily range, a simple, direct measure of buyers'/sellers' strength."
   },
   {
    "q": "What range does BOP typically move in?",
    "o": [
     "Typically between -1 and +1",
     "Between -100 and +100, like the CMO",
     "Between 0 and 10",
     "Between 0 and 1, with positive values only"
    ],
    "e": "BOP typically moves between -1 and +1; positive means buyer dominance, negative seller dominance."
   },
   {
    "q": "How does BOP differ from the CMF learned earlier?",
    "o": [
     "BOP uses no volume, only price levels — simpler but less complete",
     "BOP uses volume; the CMF doesn't",
     "The CMF never uses volume, contrary to its name",
     "BOP always gives the same result as the CMF in every case"
    ],
    "e": "BOP uses no volume, only price levels, which makes it simpler but less complete than the volume-based CMF."
   },
   {
    "q": "What is BOP used for in practice?",
    "o": [
     "Measuring candle wicks",
     "In smoothed form, watching zero-line crossovers",
     "Forecasting the daily price range",
     "Optimising leverage"
    ],
    "e": "Many use BOP in smoothed form (with a moving average), watching zero-line crossovers like other momentum tools."
   }
  ]
 },
 "391": {
  "t": "The Ultimate Oscillator",
  "s": "Combines the momentum of three different horizons into one measure",
  "cards": [
   {
    "t": "What is the basic idea of the Ultimate Oscillator?",
    "b": "<p>Larry Williams combines <strong style=\"color:#CC66FF\">three momentum measures of different periods</strong>, weighted, reducing the false signals of indicators built on a single horizon.</p>"
   },
   {
    "t": "Why does this reduce the chance of false signals?",
    "b": "<p>If all three horizons <strong style=\"color:#CC66FF\">agree</strong>, the signal is more reliable than relying on a single, short period.</p>"
   },
   {
    "t": "What range does it move in?",
    "b": "<p>Between 0 and 100, like the <strong style=\"color:#CC66FF\">RSI</strong> — with overbought/oversold zones, though the thresholds may differ.</p>"
   },
   {
    "t": "What is it used for in practice?",
    "b": "<p>Many use it for <strong style=\"color:#CC66FF\">spotting divergences</strong>, since combining three horizons can give a more stable signal than a plain RSI.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the basic idea of the Ultimate Oscillator?",
    "o": [
     "It combines three momentum measures of different periods, weighted",
     "A single, short-period momentum measure",
     "One short-period momentum reading with no other horizon",
     "It measures a single period's momentum, without smoothing"
    ],
    "e": "The Ultimate Oscillator combines three momentum measures of different periods, weighted, reducing false signals."
   },
   {
    "q": "Why does combining several horizons reduce the chance of false signals?",
    "o": [
     "If all three horizons agree, the signal is more reliable than one short period",
     "Because the Ultimate Oscillator never really uses several horizons",
     "It doesn't; it stays just as noisy as a single horizon",
     "Because combining several horizons always amplifies false signals"
    ],
    "e": "If all three horizons agree, the signal is more reliable than relying on a single, short period."
   },
   {
    "q": "What scale does the Ultimate Oscillator move on?",
    "o": [
     "Between -1 and +1, like the Balance of Power indicator",
     "Between 0 and 100, like the RSI",
     "Unbounded in both negative and positive directions, with no upper limit",
     "Always exactly 50, a fixed value that never changes"
    ],
    "e": "The Ultimate Oscillator moves on a 0–100 scale, like the RSI, with overbought/oversold zones."
   },
   {
    "q": "What is the Ultimate Oscillator often used for?",
    "o": [
     "Long-term forecasting of trend direction",
     "Forecasting daily volatility peaks",
     "Forecasting the exact time of a peak",
     "Spotting divergences, as combining three horizons gives a steadier signal"
    ],
    "e": "Many use the Ultimate Oscillator to spot divergences, since combining three horizons can give a more stable signal."
   }
  ]
 },
 "393": {
  "t": "The Advance Block Pattern",
  "s": "A rising run where each candle is weaker than the last",
  "cards": [
   {
    "t": "What characterises the Advance Block pattern?",
    "b": "<p>Three <strong style=\"color:#CC66FF\">rising green candles</strong>, each body <strong style=\"color:#CC66FF\">progressively smaller</strong> and/or with a longer upper wick than the previous one.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"84.0\" x2=\"118.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"88.0\" width=\"16\" height=\"36.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"44.0\" x2=\"150.0\" y2=\"96.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"48.0\" width=\"16\" height=\"44.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"12.0\" x2=\"182.0\" y2=\"56.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"16.0\" width=\"16\" height=\"36.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Advance Block: three rising candles with progressively weakening bodies</p>"
   },
   {
    "t": "How does it differ from Three White Soldiers?",
    "b": "<p>Three White Soldiers has <strong style=\"color:#CC66FF\">strong, similar-sized</strong> bodies — the Advance Block signals tiring momentum with weakening, deteriorating candles.</p>"
   },
   {
    "t": "What does the Advance Block signal?",
    "b": "<p>Although all three candles are green, the <strong style=\"color:#CC66FF\">progressive weakening</strong> can signal buying strength running out, much like the Deliberation pattern learned earlier.</p>"
   },
   {
    "t": "Why is it important to tell it apart from Three White Soldiers?",
    "b": "<p>If someone mistakes the Advance Block for <strong style=\"color:#CC66FF\">Three White Soldiers</strong>, they may read a falsely strong continuation signal, when reality is the opposite.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Advance Block pattern?",
    "o": [
     "Three falling red candles, contradicting the bullish context",
     "Three red candles with ever-stronger bodies",
     "Three falling red candles with ever-weaker bodies",
     "Three rising green candles, each with a progressively weaker body"
    ],
    "e": "The Advance Block is three rising green candles, each body progressively smaller and/or with a longer upper wick."
   },
   {
    "q": "How does the Advance Block differ from Three White Soldiers?",
    "o": [
     "The Advance Block is always a stronger signal than Three White Soldiers",
     "Three White Soldiers never actually occurs in real market practice",
     "Three White Soldiers has strong, similar bodies; the Advance Block weakening candles",
     "The Advance Block has strengthening, ever-larger bodies"
    ],
    "e": "Three White Soldiers has strong, similar-sized bodies, while the Advance Block signals tiring momentum with weakening candles."
   },
   {
    "q": "What can the Advance Block pattern signal?",
    "o": [
     "Strengthening buying power",
     "Growing buying pressure and an accelerating trend",
     "Buying strength running out, like the Deliberation pattern learned earlier",
     "Ever-stronger buying right to the trend's end"
    ],
    "e": "Although all three candles are green, progressive weakening can signal buying strength running out, like Deliberation."
   },
   {
    "q": "Why is it important to tell the Advance Block apart from Three White Soldiers?",
    "o": [
     "Mistaking it for Three White Soldiers can give a falsely strong continuation reading",
     "It isn't, whichever we see the signal is always the same",
     "Because the two patterns can never appear on the same chart, excluding each other",
     "Because Three White Soldiers is always a weaker signal than the Advance Block"
    ],
    "e": "Mistaking the Advance Block for Three White Soldiers can give a falsely strong continuation reading, when reality is the opposite."
   }
  ]
 },
 "397": {
  "t": "The Know Sure Thing (KST) Indicator",
  "s": "A weighted combination of momentum measures over four horizons",
  "cards": [
   {
    "t": "What is the basic idea of Know Sure Thing?",
    "b": "<p>Martin Pring combines <strong style=\"color:#CC66FF\">four momentum measures over different horizons</strong>, weighted, giving a single, cleaner trend signal.</p>"
   },
   {
    "t": "Why is it called 'Know Sure Thing'?",
    "b": "<p>The name is somewhat <strong style=\"color:#CC66FF\">ironic/humorous</strong> — in reality no indicator is a 'sure thing'; it rather mocks optimistic marketing language.</p>"
   },
   {
    "t": "How is it similar to the Ultimate Oscillator learned earlier?",
    "b": "<p>Both <strong style=\"color:#CC66FF\">combine several horizons</strong>, reducing the weaknesses of indicators built on a single period.</p>"
   },
   {
    "t": "What is it used for in practice?",
    "b": "<p>Traders watch signal-line <strong style=\"color:#CC66FF\">crossovers</strong> and zero-line crossings, like other momentum-based tools.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the basic idea of Know Sure Thing?",
    "o": [
     "The slope of a single short-term moving average",
     "A weighted combination of momentum measures over four different horizons",
     "A single short-period momentum measure",
     "The slope of a single long-term moving average"
    ],
    "e": "Know Sure Thing combines four momentum measures over different horizons, weighted, giving a cleaner trend signal."
   },
   {
    "q": "Why is this indicator called 'Know Sure Thing'?",
    "o": [
     "The name is somewhat ironic — no indicator is really a 'sure thing'",
     "Because its inventor was originally called Sure Thing",
     "Because the indicator always gives 100% accurate signals, without exception",
     "Because the broker guarantees the signal's accuracy to every client"
    ],
    "e": "The name is somewhat ironic — no indicator is a 'sure thing'; it mocks optimistic marketing language."
   },
   {
    "q": "How is the KST similar to the Ultimate Oscillator learned earlier?",
    "o": [
     "The KST never combines several horizons, unlike the Ultimate Oscillator",
     "Both combine several horizons, reducing the weaknesses of single-period indicators",
     "The Ultimate Oscillator relies solely on one horizon, like the KST",
     "Both use a single horizon"
    ],
    "e": "Both combine several horizons, reducing the weaknesses of indicators built on a single period."
   },
   {
    "q": "What is the KST used for in practice?",
    "o": [
     "Measuring daily volume",
     "Measuring volatility instead of trend",
     "Forecasting gaps",
     "Watching signal-line crossovers and zero-line crossings"
    ],
    "e": "Traders watch signal-line crossovers and zero-line crossings, like other momentum-based tools."
   }
  ]
 },
 "402": {
  "t": "The Unique Three River Bottom Pattern",
  "s": "A rare three-candle bullish pattern, a blend of Hammer and Harami",
  "cards": [
   {
    "t": "What characterises the Unique Three River Bottom?",
    "b": "<p>A long <strong style=\"color:#CC66FF\">red candle</strong>, then a <strong style=\"color:#CC66FF\">Hammer-like</strong> candle, then a small green candle that doesn't reach the previous high.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"12.0\" x2=\"118.0\" y2=\"72.5\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"22.1\" width=\"16\" height=\"40.3\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"62.4\" x2=\"150.0\" y2=\"123.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"72.5\" width=\"16\" height=\"40.3\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"67.5\" x2=\"182.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"77.6\" width=\"16\" height=\"40.3\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Unique Three River: a long fall, then Hammer-like stabilisation, then a small rise</p>"
   },
   {
    "t": "Why is it called 'unique'?",
    "b": "<p>The pattern <strong style=\"color:#CC66FF\">occurs relatively rarely</strong> in perfect form, which is how it got this name in classic Japanese candlestick terminology.</p>"
   },
   {
    "t": "What does this pattern signal?",
    "b": "<p>The long-wicked second candle shows <strong style=\"color:#CC66FF\">stabilisation</strong> at a low, and the third candle can signal the start of bullish sentiment.</p>"
   },
   {
    "t": "Why is it a weaker signal than a clean Hammer?",
    "b": "<p>The pattern is <strong style=\"color:#CC66FF\">more complex</strong>; its three-candle conditions make it less clear-cut and harder to identify than a standalone Hammer.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Unique Three River Bottom pattern?",
    "o": [
     "Three identical green candles in an uptrend",
     "A long red candle, then a Hammer-like candle, then a small green candle",
     "A long green candle, then two red candles, contradicting the bullish name",
     "Three green candles, each closing lower"
    ],
    "e": "The Unique Three River Bottom is a long red candle, a Hammer-like candle, then a small green candle."
   },
   {
    "q": "Why is this pattern called 'unique'?",
    "o": [
     "Because it's the only pattern in the whole of candlestick terminology",
     "It occurs relatively rarely in perfect form in real market data",
     "Because it occurs every day, the most common pattern of all",
     "Because it occurs on every market day"
    ],
    "e": "The pattern occurs relatively rarely in perfect form, hence its name in classic Japanese candlestick terminology."
   },
   {
    "q": "What does the Unique Three River Bottom pattern signal?",
    "o": [
     "The fall continuing with new lows",
     "An accelerating downtrend",
     "The decline speeding up with the third candle",
     "Stabilisation at a low; the third candle may mark the start of bullish sentiment"
    ],
    "e": "The long-wicked second candle shows stabilisation at a low, and the third candle can signal the start of bullish sentiment."
   },
   {
    "q": "Why is the Unique Three River Bottom a weaker signal than a clean Hammer?",
    "o": [
     "It isn't; it's always a stronger signal than any standalone Hammer",
     "Because the pattern never relates to the Hammer in any way",
     "Its more complex three-candle conditions make it less clear-cut and harder to spot",
     "Because the Hammer alone never gives a real, practical signal"
    ],
    "e": "The pattern's more complex three-candle conditions make it less clear-cut and harder to identify than a standalone Hammer."
   }
  ]
 },
 "406": {
  "t": "The Aroon Oscillator",
  "s": "Aroon Up and Down compressed into a single line",
  "cards": [
   {
    "t": "How does the Aroon Oscillator relate to the Aroon indicator learned earlier?",
    "b": "<p>The <strong style=\"color:#CC66FF\">Aroon Oscillator</strong> combines the difference between Aroon Up and Aroon Down into a single line, making it easier to read.</p>"
   },
   {
    "t": "What range does the Aroon Oscillator move in?",
    "b": "<p>On a scale from -100 to +100 — a <strong style=\"color:#CC66FF\">positive value</strong> signals an uptrend tendency, a <strong style=\"color:#CC66FF\">negative value</strong> a downtrend tendency.</p>"
   },
   {
    "t": "Why is it sometimes easier than the two separate lines?",
    "b": "<p>A single line is <strong style=\"color:#CC66FF\">quicker to scan</strong> than watching two crossing lines — though it can also mean some loss of information.</p>"
   },
   {
    "t": "What does a zero-line crossover signal?",
    "b": "<p>Like a <strong style=\"color:#CC66FF\">crossover</strong> of the original Aroon lines, crossing the zero line can be seen as a sign of a possible trend change.</p>"
   }
  ],
  "qs": [
   {
    "q": "How does the Aroon Oscillator relate to the Aroon indicator learned earlier?",
    "o": [
     "The Aroon Oscillator never uses the Aroon Up and Down values",
     "It combines the difference between Aroon Up and Aroon Down into one line",
     "The Aroon indicator always consists of two completely independent, unrelated lines",
     "There's no connection; they remain completely independent indicators"
    ],
    "e": "The Aroon Oscillator combines the difference between Aroon Up and Aroon Down into one line, making it easier to read."
   },
   {
    "q": "What scale does the Aroon Oscillator move on?",
    "o": [
     "From -100 to +100, with positive values meaning an uptrend",
     "From 0 to 1",
     "From -1 to +1, like a correlation coefficient",
     "From 0 to 50"
    ],
    "e": "The Aroon Oscillator moves from -100 to +100; positive values signal an uptrend tendency, negative values a downtrend."
   },
   {
    "q": "Why is the Aroon Oscillator sometimes easier than the two separate Aroon lines?",
    "o": [
     "It isn't, it's always harder to scan than the two separate lines",
     "Because the Aroon Oscillator never gives a useful signal, unlike the original Aroon",
     "A single line is quicker to scan than watching two crossing lines",
     "Because the Aroon Oscillator always reacts more slowly than the original Aroon"
    ],
    "e": "A single line is quicker to scan than two crossing lines, though it can mean some loss of information."
   },
   {
    "q": "What does an Aroon Oscillator zero-line crossover signal?",
    "o": [
     "A surge in volume",
     "Only rising volatility, with no trend change",
     "That the trend will certainly continue",
     "A possible trend change, like a crossover of the original Aroon lines"
    ],
    "e": "Crossing the zero line can signal a possible trend change, like a crossover of the original Aroon lines."
   }
  ]
 }
});

// ---- Part 14: lessons 411–443 ----
Object.assign(window.LESSONS_EN, {
 "411": {
  "t": "The Meeting Lines Pattern",
  "s": "Two candles with the same close, arriving from opposite directions",
  "cards": [
   {
    "t": "What characterises the Meeting Lines pattern?",
    "b": "<p>Two <strong style=\"color:#CC66FF\">opposite-coloured</strong> candles that \"meet\" at <strong style=\"color:#CC66FF\">the same close</strong> — one arriving from above, the other from below.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"12.0\" x2=\"134.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"31.3\" width=\"16\" height=\"77.3\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"108.7\" x2=\"166.0\" y2=\"12.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"31.3\" width=\"16\" height=\"96.7\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Meeting Lines: two opposite candles with the same close</p>"
   },
   {
    "t": "How does it differ from the Matching Low/High learned earlier?",
    "b": "<p>The Matching Low/High consists of <strong style=\"color:#CC66FF\">same-direction</strong> candles — Meeting Lines links opposite-coloured candles with the same close.</p>"
   },
   {
    "t": "What does Bullish Meeting Lines signal?",
    "b": "<p>In a downtrend, a green candle after a red one that <strong style=\"color:#CC66FF\">closes at the same level</strong> — the fall's momentum has stalled, signalling a possible reversal.</p>"
   },
   {
    "t": "Why wait for confirmation?",
    "b": "<p>As with many other <strong style=\"color:#CC66FF\">weaker signals</strong>, it's useful to watch for confirmation from the next candle before deciding.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Meeting Lines pattern?",
    "o": [
     "Two opposite-coloured candles meeting at the same close",
     "Two same-coloured candles with opposite closes, independently",
     "Two candles starting from the same open",
     "Two same-coloured candles with different closes"
    ],
    "e": "Meeting Lines are two opposite-coloured candles that 'meet' at the same close, arriving from opposite directions."
   },
   {
    "q": "How does Meeting Lines differ from the Matching Low/High?",
    "o": [
     "Meeting Lines is always bigger than any Matching pattern",
     "Meeting Lines consists of same-coloured candles with different closes",
     "The Matching Low/High never actually occurs in real market practice",
     "Matching uses same-direction candles; Meeting Lines opposite colours with the same close"
    ],
    "e": "The Matching Low/High uses same-direction candles, while Meeting Lines links opposite-coloured candles with the same close."
   },
   {
    "q": "What does Bullish Meeting Lines signal?",
    "o": [
     "Bearish continuation",
     "The fall's momentum stalling, signalling a possible reversal",
     "Complete seller dominance",
     "The decline accelerating"
    ],
    "e": "In a downtrend, a green candle after a red one closing at the same level shows the fall's momentum stalling, a possible reversal."
   },
   {
    "q": "Why is it worth waiting for confirmation after Meeting Lines?",
    "o": [
     "It isn't, on its own it's always a sufficient signal",
     "As with many weaker signals, it helps to watch the next candle's confirmation",
     "Because Meeting Lines always gives a false signal and should be ignored",
     "Because Meeting Lines is always a strong, standalone signal"
    ],
    "e": "As with many weaker signals, it helps to watch for the next candle's confirmation before deciding."
   }
  ]
 },
 "414": {
  "t": "The Ichimoku Kumo Twist (Cloud Twist)",
  "s": "When the cloud's two boundary lines cross, foreshadowing a trend change",
  "cards": [
   {
    "t": "What is a Kumo Twist?",
    "b": "<p>The two boundary lines (Senkou Span A and B) of the <strong style=\"color:#CC66FF\">Ichimoku Cloud</strong> learned earlier cross each other — this phenomenon is called a Kumo Twist.</p>"
   },
   {
    "t": "Why is it interesting that it can be seen in advance?",
    "b": "<p>The cloud is <strong style=\"color:#CC66FF\">projected 26 periods ahead</strong>, so an upcoming Kumo Twist is visible today, before it actually happens.</p>"
   },
   {
    "t": "What does a Kumo Twist from bearish to bullish signal?",
    "b": "<p>If the cloud's <strong style=\"color:#CC66FF\">colour flips from red to green</strong> (or vice versa), it can indicate a potential trend change that can be anticipated.</p>"
   },
   {
    "t": "Why is this forward visibility unique among indicators?",
    "b": "<p>Most indicators show <strong style=\"color:#CC66FF\">only present or past</strong> data — the Ichimoku cloud specifically has a component projected into the future.</p>"
   }
  ],
  "qs": [
   {
    "q": "Which two lines crossing produce an Ichimoku Kumo Twist?",
    "o": [
     "The Chikou Span crossing price",
     "The Ichimoku Cloud's two boundary lines (Senkou Span A and B)",
     "The Tenkan-sen crossing the Kijun-sen",
     "A standalone, completely new indicator unrelated to the Ichimoku system"
    ],
    "e": "A Kumo Twist is the crossing of the Ichimoku Cloud's two boundary lines, Senkou Span A and B."
   },
   {
    "q": "Why is it interesting that a Kumo Twist can be seen in advance?",
    "o": [
     "The cloud is projected 26 periods ahead, so a future twist is visible today",
     "It can't; a Kumo Twist can only ever be recognised afterwards",
     "Because a Kumo Twist can be calculated only from past data, after the fact",
     "Because no indicator's cloud can ever be projected forward, unlike Ichimoku's"
    ],
    "e": "The cloud is projected 26 periods ahead, so an upcoming Kumo Twist is visible today, before it happens."
   },
   {
    "q": "What does it signal if the cloud's colour flips from red to green (or vice versa)?",
    "o": [
     "Always an immediate, guaranteed trend continuation within the next minute",
     "Nothing, the cloud's colour never has real meaning in analysis",
     "Only falling volatility",
     "A potential trend change that can be anticipated in advance"
    ],
    "e": "A cloud colour flip from red to green (or vice versa) can indicate a potential trend change that can be anticipated."
   },
   {
    "q": "Why is the Ichimoku cloud's forward visibility unique among indicators?",
    "o": [
     "Because the Ichimoku cloud never has any forward-projected element",
     "Because every other indicator is also projected exactly 26 periods ahead",
     "It isn't unique; every indicator has a forward-projected component",
     "Most indicators show only present or past data; Ichimoku also projects forward"
    ],
    "e": "Most indicators show only present or past data, while the Ichimoku cloud specifically has a forward-projected component."
   }
  ]
 },
 "419": {
  "t": "Relative Strength Comparative",
  "s": "Measures an asset's performance relative to a benchmark",
  "cards": [
   {
    "t": "What is the basic idea of Relative Strength Comparative?",
    "b": "<p>This tool is <strong style=\"color:#CC66FF\">not the same as the RSI</strong> — it plots an asset's price as a ratio relative to another asset (e.g. an index).</p>"
   },
   {
    "t": "What does it mean if the relative strength line rises?",
    "b": "<p>If the line <strong style=\"color:#CC66FF\">rises</strong>, the asset is outperforming the benchmark, regardless of the raw price change.</p>"
   },
   {
    "t": "Why is it useful in the screening process?",
    "b": "<p>It helps identify which assets are <strong style=\"color:#CC66FF\">outperforming</strong> the market, even when the market itself is moving sideways or falling.</p>"
   },
   {
    "t": "Why is it important to tell it apart from the RSI learned earlier?",
    "b": "<p>Despite the similar name it's a <strong style=\"color:#CC66FF\">completely different</strong> concept — the RSI measures momentum, Relative Strength Comparative measures relative performance.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the basic idea of Relative Strength Comparative?",
    "o": [
     "The same as the RSI, just under another name, with an identical calculation",
     "A 7-day average of the asset's RSI value",
     "The asset's own RSI value, with no comparison",
     "It plots an asset's price as a ratio relative to another asset (a benchmark)"
    ],
    "e": "Relative Strength Comparative plots an asset's price as a ratio to another asset (e.g. an index); it's not the RSI."
   },
   {
    "q": "What does it mean if the relative strength line rises?",
    "o": [
     "The asset is outperforming the benchmark, regardless of the raw price change",
     "That the asset's price is always falling in absolute terms",
     "Nothing, a rising line never has real meaning in market analysis",
     "That the asset's price is rising in absolute terms"
    ],
    "e": "A rising line means the asset is outperforming the benchmark, regardless of the raw price change."
   },
   {
    "q": "Why is Relative Strength Comparative useful for screening?",
    "o": [
     "It isn't; screening never uses relative performance measures",
     "It shows the asset's daily volume",
     "It helps spot assets outperforming the market, even in sideways or falling markets",
     "It shows the daily change in the asset's absolute price"
    ],
    "e": "It helps identify which assets are outperforming the market, even when the market itself is sideways or falling."
   },
   {
    "q": "Why distinguish Relative Strength Comparative from the RSI learned earlier?",
    "o": [
     "No need, both measure exactly the same thing under different names",
     "Despite the similar name it's different: the RSI measures momentum, this relative performance",
     "Because the RSI can never be measured against any benchmark",
     "Because Relative Strength Comparative always gives the same value as the RSI"
    ],
    "e": "Despite the similar name it's a completely different concept: the RSI measures momentum, this measures performance against a benchmark."
   }
  ]
 },
 "420": {
  "t": "Envelope Channels",
  "s": "Fixed-percentage bands around a moving average — a simple volatility tool",
  "cards": [
   {
    "t": "What is an Envelope channel?",
    "b": "<p>An <strong style=\"color:#CC66FF\">Envelope</strong> is a fixed <strong style=\"color:#CC66FF\">percentage band</strong> (e.g. ±2%) drawn around a moving average, unlike the Bollinger Band's dynamic, deviation-based band.</p>"
   },
   {
    "t": "How does it differ from Bollinger Bands?",
    "b": "<p>Bollinger Band width <strong style=\"color:#CC66FF\">adapts to volatility</strong> dynamically, while the Envelope always keeps a fixed percentage distance, regardless of market conditions.</p>"
   },
   {
    "t": "Why is the Envelope simpler but less flexible?",
    "b": "<p>Its simplicity means it's <strong style=\"color:#CC66FF\">easy to understand</strong>, but the drawback is that it doesn't adapt automatically to changing volatility.</p>"
   },
   {
    "t": "What is it used for in practice?",
    "b": "<p>Many use it to identify <strong style=\"color:#CC66FF\">overbought/oversold</strong> zones, much like Bollinger Bands, but with simpler logic.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is an Envelope channel?",
    "o": [
     "Two deviation-based, dynamically widening bands",
     "A dynamic, deviation-based band around the average, exactly like Bollinger",
     "A fixed-percentage band around a moving average, unlike Bollinger's dynamic band",
     "A band that widens and narrows dynamically with standard deviation"
    ],
    "e": "An Envelope is a fixed-percentage band (e.g. ±2%) around a moving average, unlike the Bollinger Band's dynamic band."
   },
   {
    "q": "How does the Envelope differ from Bollinger Bands?",
    "o": [
     "No meaningful difference; they're practically the same tool",
     "Bollinger adapts to volatility dynamically; the Envelope keeps a fixed distance",
     "Bollinger Bands never adapt to volatility, contrary to their purpose",
     "The Envelope always adapts to volatility dynamically, like Bollinger"
    ],
    "e": "Bollinger Band width adapts dynamically to volatility, while the Envelope always keeps a fixed percentage distance."
   },
   {
    "q": "Why is the Envelope simpler but less flexible?",
    "o": [
     "Because the Envelope can never be applied to any asset in practice",
     "Because the Envelope is always more accurate than Bollinger Bands",
     "It's easy to understand but doesn't adapt automatically to changing volatility",
     "It isn't simpler; it's always more complicated than Bollinger Bands"
    ],
    "e": "Its simplicity makes it easy to understand, but it doesn't adapt automatically to changing volatility."
   },
   {
    "q": "What is the Envelope channel used for in practice?",
    "o": [
     "Measuring volume",
     "Identifying overbought/oversold zones, like Bollinger Bands but with simpler logic",
     "Pinpointing exactly when a trend will finish",
     "Calculating an exact target price"
    ],
    "e": "Many use it to identify overbought/oversold zones, like Bollinger Bands but with simpler logic."
   }
  ]
 },
 "422": {
  "t": "Three Black Crows: Signs of Exhaustion",
  "s": "When the third red candle's size reveals the odds of continuation",
  "cards": [
   {
    "t": "A reminder of the Three Black Crows pattern",
    "b": "<p>Three consecutive <strong style=\"color:#CC66FF\">red candles, each closing lower</strong> — the classic bearish continuation pattern learned earlier.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"12.0\" x2=\"118.0\" y2=\"52.3\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"22.1\" width=\"16\" height=\"25.2\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"47.3\" x2=\"150.0\" y2=\"87.7\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"82.6\" width=\"16\" height=\"2.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"82.6\" x2=\"182.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"87.7\" width=\"16\" height=\"35.3\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Three Black Crows: three descending red candles</p>"
   },
   {
    "t": "What should you watch in the third candle's size?",
    "b": "<p>If the <strong style=\"color:#CC66FF\">third candle has a bigger body</strong> than the previous two, that can signal a strong, continuing fall — if smaller, momentum may be fading.</p>"
   },
   {
    "t": "Why does this refinement of the earlier pattern matter?",
    "b": "<p>Simply identifying the pattern <strong style=\"color:#CC66FF\">isn't enough</strong> — the candles' relative size gives extra information about the state of momentum.</p>"
   },
   {
    "t": "Which earlier pattern does this logic resemble?",
    "b": "<p>It resembles the <strong style=\"color:#CC66FF\">Advance Block</strong> pattern learned earlier, just in reverse — analysing the falling candles' size helps spot exhaustion.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Three Black Crows pattern?",
    "o": [
     "Three consecutive green candles, each closing higher, contradicting the name",
     "Three green candles with ever-higher closes",
     "Three successive green bars each finishing above the last",
     "A run of three red bars, every close below the prior one"
    ],
    "e": "Three Black Crows are three consecutive red candles, each closing lower — a classic bearish continuation pattern."
   },
   {
    "q": "What should you watch in the third candle's size in Three Black Crows?",
    "o": [
     "It must always be the same size, otherwise it isn't a real Three Black Crows",
     "If bigger than the previous ones it can signal strong continuation; if smaller, fading momentum",
     "The third candle's size never affects the pattern's meaning",
     "The third candle's size doesn't matter; it always means the same"
    ],
    "e": "If the third candle's body is bigger than the previous two, it can signal a strong continuing fall; if smaller, fading momentum."
   },
   {
    "q": "Why does refining the earlier pattern by relative candle size matter?",
    "o": [
     "Relative candle size gives extra information about the state of momentum",
     "Because the Three Black Crows pattern never needs any refinement",
     "It doesn't; identifying the pattern alone is always enough",
     "Because candle size never carries any extra information"
    ],
    "e": "Merely identifying the pattern isn't enough; relative candle size gives extra information about momentum."
   },
   {
    "q": "Which earlier pattern does this size-based logic resemble?",
    "o": [
     "The Advance Block pattern, in reverse",
     "The Hammer candle",
     "The Bullish Engulfing pattern",
     "The Morning Star pattern"
    ],
    "e": "It resembles the Advance Block pattern learned earlier, in reverse — analysing falling candles' size helps spot exhaustion."
   }
  ]
 },
 "425": {
  "t": "The Rainbow Moving Average",
  "s": "Many moving averages of different periods shown together visually",
  "cards": [
   {
    "t": "What is the Rainbow Moving Average concept?",
    "b": "<p>Many moving averages of <strong style=\"color:#CC66FF\">closely spaced periods</strong> are drawn on the chart at once, giving a rainbow-like, banded appearance.</p>"
   },
   {
    "t": "What does it signal when the bands stay tightly together?",
    "b": "<p>Tightly packed bands can signal <strong style=\"color:#CC66FF\">consolidation or sideways movement</strong>, much like the moving-average convergence learned earlier.</p>"
   },
   {
    "t": "What does it signal when the bands fan out?",
    "b": "<p>Fanning bands can signal a <strong style=\"color:#CC66FF\">strengthening trend</strong> — the wider the \"rainbow\", the stronger the momentum.</p>"
   },
   {
    "t": "Why is this approach visually useful?",
    "b": "<p>Trend strength and direction are <strong style=\"color:#CC66FF\">clear at a glance</strong>, without analysing each moving average separately.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the Rainbow Moving Average concept?",
    "o": [
     "Many moving averages of closely spaced periods drawn at once, looking like a rainbow",
     "A single colour-coded moving average showing trend direction",
     "One moving average coloured by the trend",
     "A single standalone moving average, with no other component"
    ],
    "e": "The Rainbow Moving Average draws many moving averages of closely spaced periods at once, giving a rainbow-like look."
   },
   {
    "q": "What does it signal when the Rainbow bands stay tightly together?",
    "o": [
     "Consolidation or sideways movement, like moving-average convergence",
     "A strong, accelerating trend",
     "An intensifying, extreme trend per the formations learned earlier",
     "Nothing, the bands' spacing never carries real meaning"
    ],
    "e": "Tightly packed bands can signal consolidation or sideways movement, like the moving-average convergence learned earlier."
   },
   {
    "q": "What does it signal when the Rainbow bands fan out?",
    "o": [
     "Consolidation or sideways movement, contradicting what fanning means",
     "A strengthening trend — the wider the 'rainbow', the stronger the momentum",
     "Nothing, fanning bands never carry real meaning in the market",
     "An approaching reversal and fading momentum"
    ],
    "e": "Fanning bands can signal a strengthening trend; the wider the 'rainbow', the stronger the momentum."
   },
   {
    "q": "Why is the Rainbow Moving Average approach visually useful?",
    "o": [
     "Because the Rainbow Moving Average never gives useful visual information",
     "It isn't; it's always harder to read than a single moving average",
     "Trend strength and direction are clear at a glance, without analysing each average",
     "Because many moving averages at once are always more confusing than one line"
    ],
    "e": "Trend strength and direction are clear at a glance, without analysing each moving average separately."
   }
  ]
 },
 "429": {
  "t": "The Rickshaw Man Pattern",
  "s": "A Doji with extremely long wicks and a balanced, central body",
  "cards": [
   {
    "t": "What characterises the Rickshaw Man pattern?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Doji</strong> variant with extremely long, <strong style=\"color:#CC66FF\">roughly equal</strong> upper and lower wicks, its body exactly in the middle of the range.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"70.0\" width=\"16\" height=\"2.0\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Rickshaw Man: extremely long, symmetrical wicks with a tiny central body</p>"
   },
   {
    "t": "How does it differ from the Long-Legged Doji?",
    "b": "<p>The Rickshaw Man is <strong style=\"color:#CC66FF\">more specific</strong> — it requires not just long wicks but the body sitting precisely in the middle.</p>"
   },
   {
    "t": "What does the Rickshaw Man signal?",
    "b": "<p>Extreme <strong style=\"color:#CC66FF\">indecision</strong> and balance between buyers and sellers — the market can't move lastingly in either direction.</p>"
   },
   {
    "t": "Why does context matter for this pattern too?",
    "b": "<p>A Rickshaw Man appearing at an important level (support/resistance) is <strong style=\"color:#CC66FF\">more significant</strong> than at a random point, as with other Doji variants.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Rickshaw Man pattern?",
    "o": [
     "Only an upper wick with no lower one, giving the pattern an asymmetric shape",
     "A Doji variant with extremely long, roughly equal upper and lower wicks",
     "A large-bodied candle with short wicks",
     "A long-bodied candle with no wicks"
    ],
    "e": "The Rickshaw Man is a Doji variant with extremely long, roughly equal wicks and the body exactly in the middle."
   },
   {
    "q": "How does the Rickshaw Man differ from the Long-Legged Doji?",
    "o": [
     "The Rickshaw Man is always smaller than any Long-Legged Doji",
     "It's more specific, requiring not just long wicks but a precisely central body",
     "The Rickshaw Man requires short wicks",
     "The Long-Legged Doji never actually occurs in real market practice"
    ],
    "e": "The Rickshaw Man is more specific: it requires not just long wicks but the body sitting precisely in the middle."
   },
   {
    "q": "What does the Rickshaw Man pattern signal?",
    "o": [
     "Strong, one-way buying pressure",
     "Extreme indecision and balance between buyers and sellers",
     "One-sided, decisive seller dominance",
     "A continuing strong trend over the next period, guaranteed"
    ],
    "e": "The Rickshaw Man signals extreme indecision and balance between buyers and sellers, as the market can't move lastingly either way."
   },
   {
    "q": "Why does context matter for the Rickshaw Man too?",
    "o": [
     "A Rickshaw Man at an important level is more significant than at a random point",
     "Because context never affects the meaning of Doji variants",
     "Because the Rickshaw Man never relates to any technical level",
     "It doesn't; every Rickshaw Man is always an equally strong signal"
    ],
    "e": "A Rickshaw Man at an important level (support/resistance) is more significant than at a random point, like other Doji variants."
   }
  ]
 },
 "432": {
  "t": "The Zig Zag Indicator",
  "s": "Filters out minor swings, showing only significant moves",
  "cards": [
   {
    "t": "What is the basic idea of the Zig Zag indicator?",
    "b": "<p><strong style=\"color:#CC66FF\">Zig Zag</strong> draws only those price changes that exceed a <strong style=\"color:#CC66FF\">set threshold</strong>, filtering out smaller, noise-like swings.</p>"
   },
   {
    "t": "Why is it useful for identifying chart patterns?",
    "b": "<p>The simplified \"zigzag\" line <strong style=\"color:#CC66FF\">shows the significant highs and lows more clearly</strong>, making pattern recognition easier.</p>"
   },
   {
    "t": "Why is it essentially a 'lagging' indicator?",
    "b": "<p>Zig Zag draws turning points only <strong style=\"color:#CC66FF\">after the fact</strong>, once it's confirmed the move really was significant.</p>"
   },
   {
    "t": "Why isn't it suitable as a trading signal on its own?",
    "b": "<p>Because it's drawn <strong style=\"color:#CC66FF\">retroactively</strong>, Zig Zag doesn't give real-time entry signals — it's rather a visual, analytical aid.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the basic idea of the Zig Zag indicator?",
    "o": [
     "It connects every tiny price change with a line",
     "It draws every tiny price change, filtering nothing out of the movement",
     "It draws only price changes exceeding a set threshold, filtering out noise",
     "It links every small move without any filtering"
    ],
    "e": "Zig Zag draws only price changes that exceed a set threshold, filtering out smaller, noise-like swings."
   },
   {
    "q": "Why is Zig Zag useful for identifying chart patterns?",
    "o": [
     "Because Zig Zag never relates to recognising any chart pattern",
     "The simplified line shows the significant highs and lows more clearly",
     "It isn't; it always makes patterns harder to recognise",
     "Because Zig Zag always hides the significant highs and lows"
    ],
    "e": "The simplified zigzag line shows significant highs and lows more clearly, making pattern recognition easier."
   },
   {
    "q": "Why is Zig Zag a 'lagging' indicator?",
    "o": [
     "It draws turning points only afterwards, once a significant move is confirmed",
     "Because Zig Zag never draws any turning point on the chart",
     "It isn't; it always draws turning points instantly, in real time",
     "Because Zig Zag always predicts future turning points rather than drawing them after"
    ],
    "e": "Zig Zag draws turning points only afterwards, once it's confirmed the move really was significant."
   },
   {
    "q": "Why isn't Zig Zag suitable as a trading signal on its own?",
    "o": [
     "It's drawn retroactively, so it doesn't give real-time entry signals",
     "Because Zig Zag always gives wrong, unreliable signals",
     "It is; it always gives accurate, real-time entry signals",
     "Because Zig Zag never relates to any trading decision"
    ],
    "e": "Because it's drawn retroactively, Zig Zag gives no real-time entry signals; it's rather a visual, analytical aid."
   }
  ]
 },
 "435": {
  "t": "The Elder Impulse System",
  "s": "Colour-coded candles that combine two indicators visually",
  "cards": [
   {
    "t": "What is the basic idea of the Elder Impulse System?",
    "b": "<p>Alexander Elder's system colours candles <strong style=\"color:#CC66FF\">green, red or blue</strong>, based on the combined state of the EMA trend and MACD histogram learned earlier.</p>"
   },
   {
    "t": "What does a green candle mean in this system?",
    "b": "<p>A green candle shows that <strong style=\"color:#CC66FF\">both trend and momentum</strong> point bullish — strong buying confluence.</p>"
   },
   {
    "t": "What does a red candle mean?",
    "b": "<p>A red candle shows that both trend and momentum point <strong style=\"color:#CC66FF\">bearish</strong> — strong selling confluence.</p>"
   },
   {
    "t": "What does a blue candle mean?",
    "b": "<p>With a blue candle <strong style=\"color:#CC66FF\">trend and momentum contradict</strong> each other — many traders then refrain from entering in that direction.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the basic idea of the Elder Impulse System?",
    "o": [
     "It colours candles based on volume alone",
     "It colours candles based only on open and close",
     "It colours candles solely by volume",
     "It colours candles by the combined state of the EMA trend and MACD histogram"
    ],
    "e": "The Elder Impulse System colours candles green, red or blue based on the combined state of the EMA trend and MACD histogram."
   },
   {
    "q": "What does a green candle signal in the Elder Impulse System?",
    "o": [
     "Bearish confluence, contradicting what green usually means",
     "A mixed signal: trend and momentum disagree",
     "Both trend and momentum point bullish — strong buying confluence",
     "Nothing, candle colour never has real meaning in this system"
    ],
    "e": "A green candle shows both trend and momentum point bullish, signalling strong buying confluence."
   },
   {
    "q": "What does a red candle signal in the Elder Impulse System?",
    "o": [
     "A neutral state where trend and momentum disagree",
     "A mixed signal: trend bullish, momentum bearish",
     "Bullish confluence, contradicting what red usually means",
     "Both trend and momentum point bearish — strong selling confluence"
    ],
    "e": "A red candle shows both trend and momentum point bearish, signalling strong selling confluence."
   },
   {
    "q": "What does a blue candle signal in the Elder Impulse System?",
    "o": [
     "That trend and momentum always fully agree, giving a clear signal",
     "Always immediate, extreme volatility within the next minute",
     "Nothing, a blue candle never occurs in this system",
     "Trend and momentum disagree, so many refrain from entering that way"
    ],
    "e": "With a blue candle trend and momentum contradict each other, so many traders refrain from entering in that direction."
   }
  ]
 },
 "437": {
  "t": "The Three Outside Up Pattern",
  "s": "The confirmed, three-candle version of the Bullish Engulfing",
  "cards": [
   {
    "t": "What is the Three Outside Up pattern?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Bullish Engulfing</strong> followed by a third, <strong style=\"color:#CC66FF\">further rising</strong> green candle, confirming the reversal.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"56.2\" x2=\"118.0\" y2=\"122.5\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"67.2\" width=\"16\" height=\"44.2\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"39.6\" x2=\"150.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"50.7\" width=\"16\" height=\"71.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"12.0\" x2=\"182.0\" y2=\"56.2\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"23.0\" width=\"16\" height=\"27.6\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Three Outside Up: a red candle, an engulfing green candle, then a confirming rise</p>"
   },
   {
    "t": "Why is it stronger than the Engulfing alone?",
    "b": "<p>Like the <strong style=\"color:#CC66FF\">Three Inside Up</strong> pattern learned earlier, the third candle gives the signal concrete confirmation.</p>"
   },
   {
    "t": "How does it differ from Three Inside Up?",
    "b": "<p>Three Inside Up is based on the <strong style=\"color:#CC66FF\">Harami</strong> (a smaller second candle), Three Outside Up on the <strong style=\"color:#CC66FF\">Engulfing</strong> (a larger, engulfing second candle).</p>"
   },
   {
    "t": "What is Three Outside Down?",
    "b": "<p>The <strong style=\"color:#CC66FF\">mirror image</strong> of Three Outside Up: a Bearish Engulfing followed by a third, further falling red candle, confirming the bearish reversal.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the Three Outside Up pattern?",
    "o": [
     "A Bearish Harami never followed by any confirming candle",
     "A Bullish Engulfing followed by a third, further rising green candle",
     "A Bullish Harami followed by a red candle",
     "A Bearish Engulfing followed by a third red candle"
    ],
    "e": "Three Outside Up is a Bullish Engulfing followed by a third, further rising green candle, confirming the reversal."
   },
   {
    "q": "Why is Three Outside Up a stronger signal than the Engulfing alone?",
    "o": [
     "Because the third candle is always red",
     "Like Three Inside Up, the third candle gives concrete confirmation",
     "Because the Engulfing always gives false signals, Three Outside Up never does",
     "Because the third candle is smaller than the first two"
    ],
    "e": "Like the Three Inside Up learned earlier, the third candle gives the signal concrete confirmation."
   },
   {
    "q": "How does Three Outside Up differ from Three Inside Up?",
    "o": [
     "Three Inside Up is based on the Harami, Three Outside Up on the Engulfing",
     "Three Outside Up is always smaller than any Three Inside Up",
     "Three Inside Up never actually occurs in real market practice",
     "Both are based on the Engulfing pattern"
    ],
    "e": "Three Inside Up is based on the Harami (smaller second candle), Three Outside Up on the Engulfing (larger, engulfing second candle)."
   },
   {
    "q": "What is Three Outside Down?",
    "o": [
     "A Bullish Harami with a third green candle",
     "A Bullish Engulfing with a third green candle",
     "Exactly the same as Three Outside Up in every respect",
     "The mirror image of Three Outside Up: a Bearish Engulfing with a confirming falling candle"
    ],
    "e": "Three Outside Down mirrors Three Outside Up: a Bearish Engulfing followed by a third, further falling red candle."
   }
  ]
 },
 "440": {
  "t": "Twiggs Money Flow",
  "s": "A blend of OBV and CMF with exponential smoothing",
  "cards": [
   {
    "t": "What is the basic idea of Twiggs Money Flow?",
    "b": "<p>Colin Twiggs's indicator combines the <strong style=\"color:#CC66FF\">CMF logic</strong> learned earlier with exponential smoothing, giving a smoother, less noisy signal.</p>"
   },
   {
    "t": "Why is it smoother than the classic CMF?",
    "b": "<p>Applying an <strong style=\"color:#CC66FF\">exponential moving average</strong> reduces noise from daily fluctuations, showing the trend more clearly.</p>"
   },
   {
    "t": "What range does it move in?",
    "b": "<p>Like the CMF, on a scale <strong style=\"color:#CC66FF\">from -1 to +1</strong> — a positive value signals buying pressure, a negative value selling pressure.</p>"
   },
   {
    "t": "What is it used for in practice?",
    "b": "<p>Many use it for <strong style=\"color:#CC66FF\">spotting divergences</strong> and watching zero-line crossovers, with fewer false signals thanks to its smoother output.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the basic idea of Twiggs Money Flow?",
    "o": [
     "It combines CMF logic with exponential smoothing for a smoother signal",
     "A simple, unsmoothed version of the CMF",
     "The CMF calculated with a simple, unweighted average",
     "It measures only the daily average price, ignoring every other factor"
    ],
    "e": "Twiggs Money Flow combines the CMF logic learned earlier with exponential smoothing, giving a smoother, less noisy signal."
   },
   {
    "q": "Why is Twiggs Money Flow smoother than the classic CMF?",
    "o": [
     "Because the CMF can never be noisy, unlike Twiggs Money Flow",
     "It isn't; it stays just as noisy as the classic CMF",
     "The exponential moving average reduces noise from daily fluctuations",
     "Because Twiggs Money Flow never applies any smoothing technique"
    ],
    "e": "Applying an exponential moving average reduces noise from daily fluctuations, showing the trend more clearly."
   },
   {
    "q": "What scale does Twiggs Money Flow move on?",
    "o": [
     "0 to 100, like the Stochastic",
     "-100 to +100, like the Aroon",
     "-1 to +1, like the CMF",
     "0 to 1, with positive values only"
    ],
    "e": "Like the CMF, it moves from -1 to +1; positive means buying pressure, negative selling pressure."
   },
   {
    "q": "What is Twiggs Money Flow used for in practice?",
    "o": [
     "Solely for identifying volume peaks",
     "Forecasting candle colours",
     "Precisely forecasting the end of a trend",
     "Spotting divergences and watching zero-line crossovers, with fewer false signals"
    ],
    "e": "Many use it to spot divergences and watch zero-line crossovers, with fewer false signals thanks to its smoother output."
   }
  ]
 },
 "443": {
  "t": "Elder Force Index Divergence",
  "s": "When the Force Index doesn't confirm price's new high/low",
  "cards": [
   {
    "t": "What is Force Index divergence?",
    "b": "<p>Like other momentum oscillators, the <strong style=\"color:#CC66FF\">Force Index</strong> learned earlier can also show divergence against price.</p>"
   },
   {
    "t": "What does bearish divergence mean on the Force Index?",
    "b": "<p>If price makes a <strong style=\"color:#CC66FF\">new high</strong> but the Force Index shows a lower high, that can signal weakening buying strength.</p>"
   },
   {
    "t": "Why is it an especially strong signal for the Force Index?",
    "b": "<p>Because the Force Index <strong style=\"color:#CC66FF\">also builds in volume</strong>, its divergence signals weakening not only in price change but in the underlying market force.</p>"
   },
   {
    "t": "How should you combine it with other signals?",
    "b": "<p>By the confluence principle, if Force Index divergence <strong style=\"color:#CC66FF\">coincides with other signals</strong> (e.g. RSI divergence), the signal becomes more reliable.</p>"
   }
  ],
  "qs": [
   {
    "q": "What can Force Index divergence against price mean?",
    "o": [
     "Rising highs in both price and the Force Index signal strong buying",
     "It can never happen; the Force Index always follows price perfectly",
     "A new price high with a lower Force Index high can signal weakening buying strength",
     "Strengthening buying pressure along with price"
    ],
    "e": "If price makes a new high but the Force Index shows a lower high, that can signal weakening buying strength."
   },
   {
    "q": "Why is Force Index divergence an especially strong signal?",
    "o": [
     "Because Force Index divergence always gives false signals, without exception",
     "Since it builds in volume, it signals weakening market force, not just price change",
     "Because the Force Index never contains volume, contrary to its name",
     "It isn't; it's always weaker than any other momentum divergence"
    ],
    "e": "Because it builds in volume, Force Index divergence signals weakening in the underlying market force, not just price change."
   },
   {
    "q": "How should Force Index divergence be combined with other signals?",
    "o": [
     "By confluence: if it coincides with other signals, it becomes more reliable",
     "Because Force Index divergence always overrides every other signal",
     "It should never be combined; it's always sufficient on its own",
     "Because combining never improves a signal's reliability"
    ],
    "e": "By confluence, if Force Index divergence coincides with other signals (e.g. RSI divergence), it becomes more reliable."
   },
   {
    "q": "Which earlier indicators is Force Index divergence related to?",
    "o": [
     "Only the Force Index; it relates to no other momentum oscillator",
     "Like other momentum oscillators, such as the RSI or MACD",
     "Only average-price indicators, not momentum tools",
     "Solely the broker's commission, no other indicator"
    ],
    "e": "Like other momentum oscillators (RSI, MACD), the Force Index can also show divergence against price."
   }
  ]
 }
});

// ---- Part 15: lessons 446–473 ----
Object.assign(window.LESSONS_EN, {
 "446": {
  "t": "Wilder Smoothing",
  "s": "The classic smoothing technique behind many other indicators",
  "cards": [
   {
    "t": "What is Wilder Smoothing?",
    "b": "<p>J. Welles Wilder developed a special, <strong style=\"color:#CC66FF\">exponential-like smoothing</strong> technique that he used in several of his own indicators (RSI, ATR).</p>"
   },
   {
    "t": "How does it differ from the classic EMA?",
    "b": "<p>Wilder Smoothing uses a slightly <strong style=\"color:#CC66FF\">different weighting formula</strong>, reacting more slowly than a standard EMA of the same period.</p>"
   },
   {
    "t": "Why is it important to know this technique?",
    "b": "<p>Because <strong style=\"color:#CC66FF\">several indicators learned earlier</strong> (RSI, ATR) use it, understanding Wilder Smoothing helps you understand those tools more deeply.</p>"
   },
   {
    "t": "Why is it sometimes called 'Wilder's Moving Average'?",
    "b": "<p>Although <strong style=\"color:#CC66FF\">technically different</strong> from a classic moving average, its function is similar — it gives a smoothed, lagging average value.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is Wilder Smoothing?",
    "o": [
     "The simplest, unweighted arithmetic mean",
     "A special, exponential-like smoothing technique Wilder used in several indicators",
     "A simple, unweighted moving average",
     "The name of one specific indicator, a tool with no other function"
    ],
    "e": "J. Welles Wilder developed a special, exponential-like smoothing technique used in several of his indicators (RSI, ATR)."
   },
   {
    "q": "How does Wilder Smoothing differ from the classic EMA?",
    "o": [
     "It uses a different weighting formula, reacting more slowly than a standard EMA",
     "Wilder Smoothing always reacts faster than any EMA in every case",
     "It reacts faster than a standard EMA",
     "The EMA never uses any weighting technique, unlike Wilder Smoothing"
    ],
    "e": "Wilder Smoothing uses a slightly different weighting formula, reacting more slowly than a standard EMA of the same period."
   },
   {
    "q": "Why is it important to know the Wilder Smoothing technique?",
    "o": [
     "Because Wilder Smoothing is the only truly reliable smoothing method",
     "Because every trader is required to apply this technique actively",
     "Several indicators learned earlier (RSI, ATR) use it, so knowing it deepens understanding",
     "It doesn't matter; it's needless knowledge for every trader alike"
    ],
    "e": "Because several indicators learned earlier (RSI, ATR) use it, understanding Wilder Smoothing deepens your understanding of them."
   },
   {
    "q": "Why is the technique sometimes called 'Wilder's Moving Average'?",
    "o": [
     "Because the concept of a moving average never relates to any smoothing technique",
     "Although technically different from a classic moving average, its function is similar",
     "Because Wilder Smoothing never gives a smoothed, lagging average value",
     "Because it's exactly the same as a classic moving average, with no difference"
    ],
    "e": "Although technically different from a classic moving average, its function is similar: a smoothed, lagging average value."
   }
  ]
 },
 "448": {
  "t": "Guppy Multiple Moving Average (GMMA)",
  "s": "Two groups of moving averages showing short- and long-term traders' behaviour together",
  "cards": [
   {
    "t": "What is the basic idea of the GMMA?",
    "b": "<p>Daryl Guppy draws <strong style=\"color:#CC66FF\">two groups</strong> of moving averages at once: a short-term group (active traders) and a long-term group (investors).</p>"
   },
   {
    "t": "What does it signal if the two groups separate?",
    "b": "<p>If <strong style=\"color:#CC66FF\">the two groups clearly separate</strong> and move the same way, that can signal strong, broad agreement on the trend.</p>"
   },
   {
    "t": "What does it signal if the groups intertwine?",
    "b": "<p><strong style=\"color:#CC66FF\">Intertwining</strong> (the short- and long-term groups mixing) can signal uncertainty or a trend change.</p>"
   },
   {
    "t": "Why is it useful for analysing types of market participants?",
    "b": "<p>The GMMA shows visually whether the short- and long-term trader communities <strong style=\"color:#CC66FF\">agree</strong> on direction, which can give stronger confirmation.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the basic idea of the GMMA?",
    "o": [
     "A single standalone moving average, with no other group in the system",
     "Two groups of moving averages at once: short-term and long-term traders",
     "One fast and one slow EMA",
     "A single fast and a single slow moving average"
    ],
    "e": "The GMMA draws two groups of moving averages at once: a short-term (active traders) and a long-term (investors) group."
   },
   {
    "q": "What does it signal if the two GMMA groups clearly separate?",
    "o": [
     "Uncertainty or a trend change, contradicting what separation means",
     "Complete uncertainty among traders",
     "Strong, broad agreement on the trend, if they move the same way",
     "Nothing, the groups separating never has real meaning in the market"
    ],
    "e": "If the two groups clearly separate and move the same way, that can signal strong, broad trend agreement."
   },
   {
    "q": "What does it signal if the GMMA groups intertwine?",
    "o": [
     "Uncertainty or a trend change",
     "Nothing, intertwining never has real meaning in the market",
     "Strong, clear trend agreement, contradicting what intertwining means",
     "A strong, continuing trend"
    ],
    "e": "Intertwining (short- and long-term groups mixing) can signal uncertainty or a trend change."
   },
   {
    "q": "Why is the GMMA useful for analysing types of market participants?",
    "o": [
     "Because the GMMA never distinguishes short- from long-term traders",
     "It shows visually whether short- and long-term traders agree on direction",
     "Because the GMMA is suitable solely for calculating the broker's commission",
     "It isn't; the GMMA never relates to market participants' behaviour"
    ],
    "e": "The GMMA shows visually whether short- and long-term traders agree on direction, which can give stronger confirmation."
   }
  ]
 },
 "449": {
  "t": "The Three Outside Down Pattern",
  "s": "The confirmed, three-candle version of the Bearish Engulfing",
  "cards": [
   {
    "t": "What is the Three Outside Down pattern?",
    "b": "<p>A <strong style=\"color:#CC66FF\">Bearish Engulfing</strong> followed by a third, <strong style=\"color:#CC66FF\">further falling</strong> red candle, confirming the reversal.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"12.0\" x2=\"118.0\" y2=\"80.5\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"22.5\" width=\"16\" height=\"52.7\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"17.3\" x2=\"150.0\" y2=\"101.6\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"22.5\" width=\"16\" height=\"68.5\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"85.8\" x2=\"182.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"91.1\" width=\"16\" height=\"26.4\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Three Outside Down: a green candle, an engulfing red candle, then a confirming drop</p>"
   },
   {
    "t": "Why is it stronger than the Bearish Engulfing alone?",
    "b": "<p>Like the <strong style=\"color:#CC66FF\">Three Outside Up</strong> pattern learned earlier, the third candle gives concrete confirmation.</p>"
   },
   {
    "t": "How does it differ from Three Inside Down?",
    "b": "<p>Three Inside Down is based on the <strong style=\"color:#CC66FF\">Harami</strong>, Three Outside Down on the <strong style=\"color:#CC66FF\">Engulfing</strong> — a different starting pattern.</p>"
   },
   {
    "t": "Why does volume matter for this pattern too?",
    "b": "<p>As with every candlestick pattern, <strong style=\"color:#CC66FF\">high volume</strong> on each candle increases the signal's reliability.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the Three Outside Down pattern?",
    "o": [
     "A Bullish Engulfing followed by a green candle",
     "A Bullish Harami never followed by any confirming candle",
     "A Bullish Harami followed by a green candle",
     "A Bearish Engulfing followed by a third, further falling red candle"
    ],
    "e": "Three Outside Down is a Bearish Engulfing followed by a third, further falling red candle, confirming the reversal."
   },
   {
    "q": "Why is Three Outside Down a stronger signal than the Bearish Engulfing alone?",
    "o": [
     "Because the Engulfing always gives false signals, Three Outside Down never does",
     "Like Three Outside Up, the third candle gives concrete confirmation",
     "Because the third candle is always green",
     "Because the third candle is always a Doji"
    ],
    "e": "Like the Three Outside Up learned earlier, the third candle gives the signal concrete confirmation."
   },
   {
    "q": "How does Three Outside Down differ from Three Inside Down?",
    "o": [
     "Both are based on the Harami pattern",
     "Three Outside Down is always smaller than any Three Inside Down",
     "Three Inside Down is based on the Harami, Three Outside Down on the Engulfing",
     "Three Inside Down never actually occurs in real market practice"
    ],
    "e": "Three Inside Down is based on the Harami (smaller second candle), Three Outside Down on the Engulfing (larger, engulfing second candle)."
   },
   {
    "q": "Why does volume matter for Three Outside Down too?",
    "o": [
     "Because only the engulfing candle's volume is ever checked",
     "It doesn't; volume never relates to this particular pattern",
     "Because high volume always weakens the signal's validity",
     "High volume on each candle increases the signal's reliability"
    ],
    "e": "As with every candlestick pattern, high volume on each candle increases Three Outside Down's reliability."
   }
  ]
 },
 "453": {
  "t": "The McClellan Oscillator",
  "s": "A market breadth measure calculated from advance-decline data",
  "cards": [
   {
    "t": "What is the McClellan Oscillator based on?",
    "b": "<p>It's calculated from <strong style=\"color:#CC66FF\">advance-decline</strong> data (how many stocks rose vs fell), measuring market breadth rather than a single asset's price.</p>"
   },
   {
    "t": "What is the concept of market breadth?",
    "b": "<p>Market breadth measures <strong style=\"color:#CC66FF\">how many assets</strong> take part in a trend, not just the index's bare price change.</p>"
   },
   {
    "t": "Why does it matter if an index rises because of just a few big stocks?",
    "b": "<p>If an index's rise is driven <strong style=\"color:#CC66FF\">by only a few heavyweight stocks</strong> while most others fall, that can signal a weak, risky trend.</p>"
   },
   {
    "t": "Why is this relevant to day traders too?",
    "b": "<p>Market breadth helps you understand how <strong style=\"color:#CC66FF\">broad-based</strong> a market move is, which can also affect how reliably individual assets behave.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the McClellan Oscillator based on?",
    "o": [
     "A single stock's daily price change",
     "Advance-decline data: how many stocks rose vs fell",
     "Solely a single asset's price change, with no other data",
     "A single index's daily price change"
    ],
    "e": "The McClellan Oscillator is calculated from advance-decline data (how many stocks rose vs fell), measuring breadth."
   },
   {
    "q": "What is the concept of market breadth?",
    "o": [
     "How many assets take part in a trend, not just the index's bare price change",
     "How much a single index's price fluctuates during the day, nothing else",
     "The index's daily percentage change",
     "The percentage change in the index's daily close"
    ],
    "e": "Market breadth measures how many assets take part in a trend, not just the index's bare price change."
   },
   {
    "q": "Why does it matter if an index's rise is driven by only a few big stocks?",
    "o": [
     "It can signal a weak, risky trend if a few heavyweights rise while most fall",
     "Because then it always signals a strong, broad trend, without exception",
     "Because market breadth never affects a trend's real strength",
     "It doesn't; every index rise is equally strong, regardless of breadth"
    ],
    "e": "If a few heavyweight stocks drive the rise while most others fall, that can signal a weak, risky trend."
   },
   {
    "q": "Why is market breadth relevant to day traders too?",
    "o": [
     "It isn't; this measure matters only to long-term investors",
     "It shows how broad-based a move is, which can affect individual assets' behaviour",
     "Because market breadth serves solely to calculate the broker's commission",
     "Because day traders are never affected by any market breadth measure"
    ],
    "e": "Market breadth shows how broad-based a move is, which can also affect how reliably individual assets behave."
   }
  ]
 },
 "456": {
  "t": "The Two Crows Pattern",
  "s": "Two red candles at the top of an uptrend, reaching into the first",
  "cards": [
   {
    "t": "What characterises the Two Crows pattern?",
    "b": "<p>A strong green candle is followed by <strong style=\"color:#CC66FF\">two red candles</strong>, where the second <strong style=\"color:#CC66FF\">reaches into</strong> the first one's body, after a gap.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"134.0\" y1=\"12.0\" x2=\"134.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"29.8\" width=\"16\" height=\"89.2\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"12.0\" x2=\"166.0\" y2=\"119.1\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"29.8\" width=\"16\" height=\"80.3\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Simplified illustration: two red candles at nearly the same level</p>"
   },
   {
    "t": "How does it differ from the Upside Gap Two Crows learned earlier?",
    "b": "<p>The Upside Gap Two Crows also starts with a <strong style=\"color:#CC66FF\">gap</strong> between the two red candles — the plain Two Crows is a simpler variant without that gap.</p>"
   },
   {
    "t": "What does the Two Crows pattern signal?",
    "b": "<p><strong style=\"color:#CC66FF\">Two red candles</strong> appearing at the end of an uptrend can signal weakening buying momentum and a possible reversal.</p>"
   },
   {
    "t": "Why does context (end of trend) matter here too?",
    "b": "<p>The same two candles <strong style=\"color:#CC66FF\">in a sideways market</strong> are less significant — they become a truly relevant signal at the end of a trend.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Two Crows pattern?",
    "o": [
     "Three green candles after a strong red candle",
     "Two green candles after a strong red candle",
     "A strong red candle followed by two green candles, contradicting the name",
     "A strong green candle followed by two red candles, the second reaching into the first"
    ],
    "e": "In Two Crows a strong green candle is followed by two red candles, the second reaching into the first's body after a gap."
   },
   {
    "q": "How does Two Crows differ from the Upside Gap Two Crows learned earlier?",
    "o": [
     "The Upside Gap Two Crows never actually occurs in real market practice",
     "Upside Gap Two Crows also gaps between the red candles; plain Two Crows is simpler",
     "Two Crows always starts with a gap between the two red candles",
     "Two Crows is always larger than any Upside Gap Two Crows"
    ],
    "e": "Upside Gap Two Crows also has a gap between the two red candles, while plain Two Crows is a simpler variant without it."
   },
   {
    "q": "What does the Two Crows pattern signal?",
    "o": [
     "The rise accelerating, with new highs",
     "Weakening buying momentum and a possible reversal at the end of an uptrend",
     "Strengthening buying momentum at the end of a downtrend",
     "The rise accelerating with growing buying pressure"
    ],
    "e": "Two red candles at the end of an uptrend can signal weakening buying momentum and a possible reversal."
   },
   {
    "q": "Why does context (end of trend) matter for Two Crows too?",
    "o": [
     "Because context never affects this pattern's meaning",
     "It doesn't; every Two Crows is always an equally strong signal",
     "Because Two Crows never relates to any trend context",
     "The same two candles matter less in a sideways market; at a trend's end they become relevant"
    ],
    "e": "The same two candles are less significant in a sideways market; at the end of a trend they become truly relevant."
   }
  ]
 },
 "458": {
  "t": "Volume-Weighted MACD",
  "s": "The classic MACD, but taking volume into account",
  "cards": [
   {
    "t": "What is the basic idea of the Volume-Weighted MACD?",
    "b": "<p>The classic MACD is calculated with <strong style=\"color:#CC66FF\">volume-weighted</strong> moving averages instead of plain ones, giving extra weight to high-volume days.</p>"
   },
   {
    "t": "Why can it be more accurate than the classic MACD?",
    "b": "<p>A high-volume day reflects <strong style=\"color:#CC66FF\">greater real market consensus</strong> than a similar price change on a low-volume day.</p>"
   },
   {
    "t": "How does it relate to the VWMA concept learned earlier?",
    "b": "<p>It works on a similar principle to the <strong style=\"color:#CC66FF\">VWMA</strong> learned earlier — the volume-weighting idea applied to the MACD rather than a simple moving average.</p>"
   },
   {
    "t": "Why is it less widespread than the classic MACD?",
    "b": "<p>It needs a more complex <strong style=\"color:#CC66FF\">calculation</strong>, and not every platform offers it as a standard feature, which limits its adoption.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the basic idea of the Volume-Weighted MACD?",
    "o": [
     "The classic MACD calculated with volume-weighted averages, giving high-volume days extra weight",
     "A MACD where volume replaces the signal line",
     "Exactly the same as the classic MACD, with no difference in calculation",
     "A MACD that plots volume in place of the signal line"
    ],
    "e": "The Volume-Weighted MACD calculates the classic MACD with volume-weighted averages, giving high-volume days extra weight."
   },
   {
    "q": "Why can the Volume-Weighted MACD be more accurate than the classic MACD?",
    "o": [
     "Because the Volume-Weighted MACD never takes volume into account, contrary to its name",
     "Because the classic MACD is always more accurate than the volume-weighted version",
     "It isn't; it always gives exactly as reliable a result as the classic version",
     "A high-volume day reflects greater real market consensus than a low-volume day"
    ],
    "e": "A high-volume day reflects greater real market consensus than a similar change on a low-volume day."
   },
   {
    "q": "How does the Volume-Weighted MACD relate to the VWMA concept learned earlier?",
    "o": [
     "The Volume-Weighted MACD always contradicts the VWMA concept",
     "It works like the VWMA, applying volume weighting to the MACD",
     "The VWMA never relates to any MACD-based indicator",
     "The VWMA and the Volume-Weighted MACD use opposite weighting"
    ],
    "e": "It works on a similar principle to the VWMA, applying volume weighting to the MACD rather than a simple average."
   },
   {
    "q": "Why is the Volume-Weighted MACD less widespread than the classic MACD?",
    "o": [
     "Because it can only be calculated on the weekly chart",
     "Because the Volume-Weighted MACD can never be applied to any asset in practice",
     "Because the classic MACD is always simpler and more accurate, making volume weighting pointless",
     "It needs a more complex calculation, and not every platform offers it as standard"
    ],
    "e": "The Volume-Weighted MACD needs a more complex calculation and isn't a standard feature on every platform, limiting adoption."
   }
  ]
 },
 "462": {
  "t": "Donchian Width",
  "s": "The Donchian Channel's width as a standalone volatility measure",
  "cards": [
   {
    "t": "What is the basic idea of Donchian Width?",
    "b": "<p>The distance between the upper and lower bands of the <strong style=\"color:#CC66FF\">Donchian Channel</strong> learned earlier is measured as a standalone indicator, signalling volatility.</p>"
   },
   {
    "t": "Why is it useful for identifying a squeeze?",
    "b": "<p>Like the <strong style=\"color:#CC66FF\">Bollinger Band Width</strong> concept learned earlier, a narrowing Donchian Width can signal low volatility, possibly an upcoming breakout.</p>"
   },
   {
    "t": "How does it differ from Bollinger Band Width?",
    "b": "<p>Donchian is built on the <strong style=\"color:#CC66FF\">raw, extreme</strong> price range, Bollinger on standard deviation — measuring a similar concept on a different mathematical basis.</p>"
   },
   {
    "t": "What is it used for in practice?",
    "b": "<p>As with other width-based measures, the <strong style=\"color:#CC66FF\">objective, numerical</strong> value makes it easier to identify a narrowing, compressed market state.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the basic idea of Donchian Width?",
    "o": [
     "The slope of the channel's midline",
     "The slope of the Donchian Channel's midline",
     "The daily change in the channel's midline",
     "It measures the distance between the Donchian Channel's bands, signalling volatility"
    ],
    "e": "Donchian Width measures the distance between the Donchian Channel's upper and lower bands as a standalone volatility indicator."
   },
   {
    "q": "Why is Donchian Width useful for identifying a squeeze?",
    "o": [
     "Because Donchian Width always gives the opposite result to Bollinger Band Width",
     "Because Donchian Width can never show narrowing, only widening",
     "Like Bollinger Band Width, a narrowing value can signal low volatility",
     "It isn't; squeeze identification never relates to any width measure"
    ],
    "e": "Like the Bollinger Band Width learned earlier, a narrowing Donchian Width can signal low volatility, possibly an upcoming breakout."
   },
   {
    "q": "How does Donchian Width differ from Bollinger Band Width?",
    "o": [
     "Donchian Width always gives the same value as Bollinger Band Width",
     "Donchian is built on standard deviation, Bollinger on the raw price range",
     "Bollinger Band Width never relates to any volatility measurement",
     "Donchian is built on the raw, extreme range; Bollinger on standard deviation"
    ],
    "e": "Donchian is built on the raw, extreme price range, Bollinger on standard deviation — a similar concept on a different basis."
   },
   {
    "q": "What is Donchian Width used for in practice?",
    "o": [
     "Precisely forecasting trend direction",
     "Determining trend direction",
     "Precisely forecasting the breakout's direction",
     "It makes it easier to identify a narrowing, compressed market state"
    ],
    "e": "As with other width measures, the objective numerical value makes a narrowing, compressed market state easier to identify."
   }
  ]
 },
 "464": {
  "t": "The Ladder Top Pattern",
  "s": "The bearish mirror of the Ladder Bottom, ending a gradual rise",
  "cards": [
   {
    "t": "What is the Ladder Top pattern?",
    "b": "<p>Four consecutive <strong style=\"color:#CC66FF\">green candles</strong>, each with a higher close (like a \"ladder\"), followed by a <strong style=\"color:#CC66FF\">strong, downward-turning</strong> red candle.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"102.0\" y1=\"89.3\" x2=\"102.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"94.0\" y=\"94.9\" width=\"16\" height=\"5.5\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"134.0\" y1=\"50.7\" x2=\"134.0\" y2=\"100.4\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"56.2\" width=\"16\" height=\"38.7\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"12.0\" x2=\"166.0\" y2=\"61.7\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"17.5\" width=\"16\" height=\"38.7\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"198.0\" y1=\"12.0\" x2=\"198.0\" y2=\"72.8\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"190.0\" y=\"17.5\" width=\"16\" height=\"44.2\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Ladder Top: a gradually climbing rise, then a strong reversal</p>"
   },
   {
    "t": "How does it relate to the Ladder Bottom learned earlier?",
    "b": "<p>The Ladder Top is the mirror image of the <strong style=\"color:#CC66FF\">Ladder Bottom</strong> learned earlier — the same logic, just at the end of an uptrend, with a bearish signal.</p>"
   },
   {
    "t": "What does the Ladder Top signal?",
    "b": "<p>A strong reversal after the gradual, stepwise rise can signal a <strong style=\"color:#CC66FF\">bearish reversal</strong>, showing buying strength running out.</p>"
   },
   {
    "t": "Why does the fourth candle's size matter here too?",
    "b": "<p>The <strong style=\"color:#CC66FF\">bigger and stronger</strong> the closing, downward-turning candle, the more convincing the reversal signal.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Ladder Top pattern?",
    "o": [
     "Four equal-sized candles in the same direction in a row, with no change",
     "Four consecutive red candles, then a green one",
     "Four consecutive green candles, then a strong, downward-turning red candle",
     "Four red candles, then a strong green candle"
    ],
    "e": "The Ladder Top is four consecutive green candles with ever-higher closes, followed by a strong, downward-turning red candle."
   },
   {
    "q": "How does the Ladder Top relate to the Ladder Bottom learned earlier?",
    "o": [
     "There's no connection; they remain completely independent patterns",
     "The Ladder Top is always much stronger than the Ladder Bottom",
     "The Ladder Top mirrors the Ladder Bottom: same logic, at the end of an uptrend",
     "The Ladder Bottom never actually occurs in real market practice"
    ],
    "e": "The Ladder Top mirrors the Ladder Bottom learned earlier: the same logic, at the end of an uptrend, with a bearish signal."
   },
   {
    "q": "What does the Ladder Top pattern signal?",
    "o": [
     "A bearish reversal, showing buying strength running out",
     "Bullish continuation, with buying strength growing",
     "Bullish continuation",
     "Bullish continuation after the fourth candle"
    ],
    "e": "The strong reversal after the gradual, stepwise rise can signal a bearish reversal, as buying strength runs out."
   },
   {
    "q": "Why does the fourth candle's size matter in the Ladder Top too?",
    "o": [
     "Because only the first three candles' size counts",
     "Because a smaller fourth candle is a stronger signal",
     "Because the last bar must always be the smallest of the five",
     "The bigger the downward-turning fourth candle, the more convincing the signal"
    ],
    "e": "The bigger and stronger the closing, downward-turning fourth candle, the more convincing the reversal signal."
   }
  ]
 },
 "467": {
  "t": "The Chop Zone Indicator",
  "s": "A simple, colour-coded measure that helps avoid sideways markets",
  "cards": [
   {
    "t": "What is the basic idea of the Chop Zone indicator?",
    "b": "<p>It combines <strong style=\"color:#CC66FF\">ADX-like</strong> trend-strength measurement with a simple, colour-coded display, making a sideways market easy to recognise.</p>"
   },
   {
    "t": "Why is it useful specifically for avoiding chop?",
    "b": "<p>The <strong style=\"color:#CC66FF\">choppy market</strong> learned earlier is a challenge for most trend-following strategies — this indicator specifically warns about it.</p>"
   },
   {
    "t": "What colour coding does it typically use?",
    "b": "<p>Typically <strong style=\"color:#CC66FF\">red/orange</strong> for a sideways market and green/blue for a strong trend, making the state visually clear.</p>"
   },
   {
    "t": "What is it used for in practice?",
    "b": "<p>It helps decide when <strong style=\"color:#CC66FF\">it's worth applying a trend-following</strong> strategy and when a mean-reversion or sit-out approach is better.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the basic idea of the Chop Zone indicator?",
    "o": [
     "It combines trend-strength measurement with colour coding, making sideways markets recognisable",
     "It marks volume peaks with colours",
     "It highlights volume spikes on the chart in colour",
     "It colour-codes daily volume, regardless of trend"
    ],
    "e": "Chop Zone combines ADX-like trend-strength measurement with simple colour coding, making a sideways market easy to recognise."
   },
   {
    "q": "Why is Chop Zone useful for avoiding chop?",
    "o": [
     "Because ADX can never be applied to identify a sideways market",
     "Because Chop Zone always contradicts the real market state",
     "A choppy market challenges most trend-following strategies, and this warns about it",
     "It isn't; a sideways market never challenges any strategy"
    ],
    "e": "The choppy market learned earlier challenges most trend-following strategies, and this indicator specifically warns about it."
   },
   {
    "q": "What colour coding does Chop Zone typically use?",
    "o": [
     "Only a black-and-white scale, never using any other colour",
     "Always shades of grey, ignoring every other colour",
     "Only gold, never using any other shade",
     "Red/orange for a sideways market, green/blue for a strong trend"
    ],
    "e": "It typically uses red/orange for a sideways market and green/blue for a strong trend, making the state visually clear."
   },
   {
    "q": "What can Chop Zone be used for in practice?",
    "o": [
     "Forecasting when daily volume will peak",
     "Helping decide when to use a trend-following vs a mean-reversion strategy",
     "Working out the precise fill price for an entry",
     "Setting the exact stop-loss level"
    ],
    "e": "It helps decide when to apply a trend-following strategy and when a mean-reversion or sit-out approach is better."
   }
  ]
 },
 "470": {
  "t": "The Breakaway Pattern",
  "s": "A five-candle continuation pattern that starts with a gap",
  "cards": [
   {
    "t": "What characterises the Breakaway pattern?",
    "b": "<p>A long <strong style=\"color:#CC66FF\">candle</strong>, then a <strong style=\"color:#CC66FF\">gap</strong> followed by smaller candles, and finally a strong candle that \"fills\" the gap while continuing the original direction.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"102.0\" y1=\"12.0\" x2=\"102.0\" y2=\"41.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"94.0\" y=\"19.2\" width=\"16\" height=\"18.1\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"134.0\" y1=\"41.0\" x2=\"134.0\" y2=\"70.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"126.0\" y=\"44.6\" width=\"16\" height=\"21.8\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"166.0\" y1=\"48.2\" x2=\"166.0\" y2=\"80.9\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"158.0\" y=\"55.5\" width=\"16\" height=\"21.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"198.0\" y1=\"84.5\" x2=\"198.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"190.0\" y=\"99.0\" width=\"16\" height=\"21.8\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Simplified illustration: a gap start, then a continuing decline</p>"
   },
   {
    "t": "Why is this a five-candle pattern?",
    "b": "<p>The classic Breakaway requires <strong style=\"color:#CC66FF\">five candles</strong> — one of the longer, more complex classic patterns.</p>"
   },
   {
    "t": "What does the Breakaway pattern signal?",
    "b": "<p>Despite its name (which suggests \"breaking away\"), it is really a <strong style=\"color:#CC66FF\">continuation pattern</strong> — confirming the original trend continues.</p>"
   },
   {
    "t": "Why is it rare in real market practice?",
    "b": "<p>The exact five-candle <strong style=\"color:#CC66FF\">set of conditions</strong> is rarely met perfectly — as with other complex, multi-candle classic patterns.</p>"
   }
  ],
  "qs": [
   {
    "q": "What characterises the Breakaway pattern?",
    "o": [
     "A long candle, a gap, smaller candles, then a continuing candle that fills the gap",
     "One lone candle on its own",
     "A single long candle, with no gap",
     "Two identical candles, with no gap"
    ],
    "e": "The Breakaway is a long candle, a gap, smaller candles, then a strong candle that fills the gap and continues the direction."
   },
   {
    "q": "How many candles make up the classic Breakaway pattern?",
    "o": [
     "Eight candles, far more than the actual pattern",
     "Only three, fewer than the real, classic definition",
     "Only two, contradicting the description of a complex pattern",
     "Five candles"
    ],
    "e": "The classic Breakaway requires five candles — one of the longer, more complex classic patterns."
   },
   {
    "q": "What does the Breakaway pattern really signal?",
    "o": [
     "A trend reversal, as the literal meaning of 'breaking away' suggests",
     "An immediate trend reversal",
     "An immediate, sharp turn",
     "A continuation pattern confirming the original trend continues"
    ],
    "e": "Despite its name suggesting 'breaking away', it's really a continuation pattern, confirming the original trend."
   },
   {
    "q": "Why is the Breakaway pattern rare in real market practice?",
    "o": [
     "Because the Breakaway is only theoretical and never used in practice",
     "Because it can only be drawn on the weekly chart",
     "Its exact five-candle set of conditions is rarely met perfectly",
     "Because it occurs only with cryptocurrencies"
    ],
    "e": "The exact five-candle set of conditions is rarely met perfectly, as with other complex, multi-candle classic patterns."
   }
  ]
 },
 "473": {
  "t": "Historical Volatility vs ATR",
  "s": "Two similar concepts with different calculation methods",
  "cards": [
   {
    "t": "What is Historical Volatility?",
    "b": "<p><strong style=\"color:#CC66FF\">Historical Volatility</strong> measures the standard deviation of returns over a given period, calculated on a statistical basis.</p>"
   },
   {
    "t": "How does it differ from the ATR learned earlier?",
    "b": "<p>ATR measures the <strong style=\"color:#CC66FF\">daily range</strong> (high-low), Historical Volatility the <strong style=\"color:#CC66FF\">standard deviation of close-based returns</strong> — a different mathematical approach.</p>"
   },
   {
    "t": "Which is better suited to options pricing?",
    "b": "<p><strong style=\"color:#CC66FF\">Historical Volatility</strong> (and implied volatility) is the standard tool for options pricing, not ATR.</p>"
   },
   {
    "t": "Which is better suited to sizing daily stop-losses?",
    "b": "<p><strong style=\"color:#CC66FF\">ATR</strong> is more practical and more widely used for day-trading stop-losses and position sizing, thanks to its simpler interpretation.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is Historical Volatility?",
    "o": [
     "The standard deviation of returns over a period, calculated statistically",
     "A measure of the daily price range, the gap between high and low",
     "Forward-looking fluctuation backed out of option prices",
     "Expected future swings derived from option premiums"
    ],
    "e": "Historical Volatility measures the standard deviation of returns over a given period, calculated on a statistical basis."
   },
   {
    "q": "How does Historical Volatility differ from the ATR learned earlier?",
    "o": [
     "ATR measures the daily range; Historical Volatility the deviation of close-based returns",
     "Historical Volatility always gives the same result as ATR",
     "ATR never measures any volatility characteristic, contrary to its name",
     "Both measure the daily price range the same way"
    ],
    "e": "ATR measures the daily range (high-low), Historical Volatility the standard deviation of close-based returns — a different approach."
   },
   {
    "q": "Which is better suited to options pricing?",
    "o": [
     "Both are equally unsuitable for options pricing in every case",
     "Only ATR; no other measure is ever used for options pricing",
     "Historical Volatility (and implied volatility) is the standard options-pricing tool",
     "Neither; options pricing uses other, completely unrelated measures"
    ],
    "e": "Historical Volatility (and implied volatility) is the standard tool for options pricing, not ATR."
   },
   {
    "q": "Which is better suited to sizing daily stop-losses?",
    "o": [
     "Historical Volatility, which is far more widely used for day trading than ATR",
     "ATR, which is more practical and widespread for day-trading stop-losses",
     "Both are equally unsuitable for sizing stop-losses in every case",
     "Neither; volatility measures are never used for sizing stop-losses"
    ],
    "e": "ATR is more practical and widely used for day-trading stop-losses and position sizing, thanks to its simpler interpretation."
   }
  ]
 }
});

// ---- Part 16: lessons 477–517 ----
Object.assign(window.LESSONS_EN, {
 "477": {
  "t": "Elder's Autoenvelope",
  "s": "Self-scaling envelope bands that adapt to volatility",
  "cards": [
   {
    "t": "What is the core idea of the Autoenvelope?",
    "b": "<p>A more advanced version of the <strong style=\"color:#CC66FF\">Envelope channel</strong> you learned earlier — the band width automatically adjusts to the price's historical fluctuation.</p>"
   },
   {
    "t": "How is it different from the plain Envelope channel?",
    "b": "<p>The plain Envelope uses a <strong style=\"color:#CC66FF\">fixed percentage</strong>, while the Autoenvelope scales the band algorithmically so that price crosses it only a small fraction of the time.</p>"
   },
   {
    "t": "Why is it better in volatile market conditions?",
    "b": "<p>Because it <strong style=\"color:#CC66FF\">adapts</strong> to market volatility, the Autoenvelope becomes outdated less quickly after a sudden volatility shift than a fixed Envelope.</p>"
   },
   {
    "t": "Why isn't it a perfect solution either?",
    "b": "<p><strong style=\"color:#CC66FF\">Adaptation</strong> takes time too — after a sudden, extreme change in volatility even this reacts only gradually, not instantly.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the core idea of the Autoenvelope?",
    "o": [
     "Exactly the same as the plain Envelope channel, with no difference at all",
     "The band width automatically adjusts to the price's historical fluctuation",
     "The band width is a fixed, preset percentage",
     "A fixed, preset percentage band width"
    ],
    "e": "The Autoenvelope is a more advanced version of the Envelope channel, where the band width automatically adjusts to the price's historical fluctuation."
   },
   {
    "q": "How does the Autoenvelope differ from the plain Envelope channel?",
    "o": [
     "The plain Envelope never adapts to any market condition at all",
     "The Autoenvelope uses a fixed percentage, the plain Envelope a dynamic band",
     "The Autoenvelope always uses a fixed, unchanging band like the plain Envelope",
     "The plain Envelope uses a fixed percentage, the Autoenvelope scales the band algorithmically"
    ],
    "e": "The plain Envelope uses a fixed percentage, while the Autoenvelope scales the band algorithmically so price crosses it only a small fraction of the time."
   },
   {
    "q": "Why is the Autoenvelope better in volatile market conditions?",
    "o": [
     "It adapts to volatility, so it becomes outdated less quickly after a sudden volatility shift",
     "Because the Autoenvelope never adapts to volatility, despite its name",
     "Because the fixed Envelope always adapts faster than the Autoenvelope",
     "It isn't better; it is always exactly as effective as the plain Envelope in every case"
    ],
    "e": "Because it adapts to market volatility, the Autoenvelope becomes outdated less quickly after a sudden volatility shift than a fixed Envelope."
   },
   {
    "q": "Why isn't the Autoenvelope a perfect solution either?",
    "o": [
     "It is perfect; it always adapts instantly and flawlessly to the market",
     "Because the Autoenvelope never adapts to market volatility in any way",
     "Adaptation takes time too; after a sudden, extreme volatility shift it doesn't react instantly",
     "Because the Autoenvelope always gives worse results than the plain Envelope"
    ],
    "e": "Adaptation takes time too; after a sudden, extreme volatility shift even this reacts only gradually."
   }
  ]
 },
 "478": {
  "t": "Upside Tasuki Gap Pattern",
  "s": "A third candle closing inside the gap without filling it",
  "cards": [
   {
    "t": "What defines the Upside Tasuki Gap pattern?",
    "b": "<p>After a rising <strong style=\"color:#CC66FF\">gap</strong>, two green candles, then a red candle that closes <strong style=\"color:#CC66FF\">inside the gap</strong> but doesn't fill it completely.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"60.8\" x2=\"118.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"66.9\" width=\"16\" height=\"54.9\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"79.2\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"18.1\" width=\"16\" height=\"54.9\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"24.2\" x2=\"182.0\" y2=\"60.8\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"30.3\" width=\"16\" height=\"24.4\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Upside Tasuki Gap: gap, then green candles, then a partial pullback</p>"
   },
   {
    "t": "Why does it matter that the gap isn't fully filled?",
    "b": "<p>If the red candle <strong style=\"color:#CC66FF\">doesn't reach</strong> the lower edge of the gap, it shows that the underlying bullish strength is still present.</p>"
   },
   {
    "t": "What does the Tasuki Gap signal?",
    "b": "<p>It is a gap continuation <strong style=\"color:#CC66FF\">pattern</strong> — it confirms the original trend will continue; the third candle is only a temporary pullback.</p>"
   },
   {
    "t": "Why is the difference from a fully filled gap important?",
    "b": "<p>If the gap were <strong style=\"color:#CC66FF\">completely filled</strong>, it would call the trend's validity into question — a partial pullback keeps the bullish signal intact.</p>"
   }
  ],
  "qs": [
   {
    "q": "What defines the Upside Tasuki Gap pattern?",
    "o": [
     "Three red candles after a falling gap, contradicting the bullish name",
     "One red candle after a rising gap that fills the gap",
     "After a rising gap, two green candles, then a red one closing inside the gap without filling it",
     "Three red candles after a falling gap"
    ],
    "e": "The Upside Tasuki Gap consists of two green candles after a rising gap, followed by a red candle that closes inside the gap but doesn't fill it completely."
   },
   {
    "q": "Why does it matter that the gap isn't fully filled in the Tasuki Gap pattern?",
    "o": [
     "It doesn't matter; filling the gap never affects the pattern's meaning",
     "If the red candle doesn't reach the gap's lower edge, it shows bullish strength is still present",
     "Because the Tasuki Gap pattern has nothing to do with the concept of a gap",
     "Because fully filling the gap would always give a stronger bullish signal"
    ],
    "e": "If the red candle doesn't reach the gap's lower edge, it shows the underlying bullish strength is still present."
   },
   {
    "q": "What does the Tasuki Gap pattern signal?",
    "o": [
     "The gap being filled and a trend reversal",
     "A trend reversal, signalling the immediate start of a bearish move",
     "A gap continuation pattern, confirming the original trend continues",
     "The end of the uptrend and a reversal"
    ],
    "e": "The Tasuki Gap is a continuation pattern confirming the original trend; the third candle is only a temporary pullback."
   },
   {
    "q": "Why is the difference compared with a fully filled gap important?",
    "o": [
     "Because full filling always gives a stronger, clearer bullish signal",
     "Because the Tasuki Gap pattern has nothing to do with how much of the gap is filled",
     "It isn't important; it makes no difference whether the gap is filled completely or not",
     "A fully filled gap would question the trend's validity; the partial pullback keeps the bullish signal"
    ],
    "e": "If the gap were completely filled, it would question the trend's validity; the partial pullback keeps the bullish signal intact."
   }
  ]
 },
 "481": {
  "t": "Center of Gravity Oscillator",
  "s": "John Ehlers' low-lag oscillator",
  "cards": [
   {
    "t": "What is the idea behind the Center of Gravity Oscillator?",
    "b": "<p>John Ehlers designed a <strong style=\"color:#CC66FF\">low-lag</strong> oscillator that computes the \"center of gravity\" (weighted midpoint) of prices over a given period.</p>"
   },
   {
    "t": "Why does low lag matter?",
    "b": "<p>Most traditional indicators react with <strong style=\"color:#CC66FF\">significant lag</strong> — low lag can give faster, more timely signals.</p>"
   },
   {
    "t": "How does it achieve low lag?",
    "b": "<p>The way the <strong style=\"color:#CC66FF\">weighted midpoint</strong> is calculated mathematically introduces less lag than traditional moving averages.</p>"
   },
   {
    "t": "Why is it worth knowing Ehlers' work in technical analysis?",
    "b": "<p>John Ehlers brought many <strong style=\"color:#CC66FF\">signal-processing techniques</strong> from engineering into the analysis of financial markets.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the idea behind the Center of Gravity Oscillator?",
    "o": [
     "A simple, high-lag average of prices",
     "A simple, slow moving average of prices",
     "It computes the 'center of gravity' (weighted midpoint) of prices over a period, with low lag",
     "A simple arithmetic mean of prices with heavy delay"
    ],
    "e": "John Ehlers designed a low-lag oscillator that computes the 'center of gravity' (weighted midpoint) of prices over a given period."
   },
   {
    "q": "Why does low lag matter for an indicator?",
    "o": [
     "Because high lag is always more accurate than low lag",
     "Because lag never affects an indicator's practical usefulness",
     "Most traditional indicators react with significant lag; low lag can give faster signals",
     "It doesn't matter; every indicator is equally useful regardless of lag"
    ],
    "e": "Most traditional indicators react with significant lag; low lag can give faster, more timely signals."
   },
   {
    "q": "How does the Center of Gravity Oscillator achieve low lag?",
    "o": [
     "Its weighted-midpoint calculation mathematically adds less lag than traditional moving averages",
     "Because traditional moving averages are always faster than any weighted calculation",
     "Because the indicator never uses any mathematical calculation",
     "It doesn't; it always reacts as slowly as any other indicator"
    ],
    "e": "The weighted-midpoint calculation mathematically introduces less lag than traditional moving averages."
   },
   {
    "q": "Why is it worth knowing John Ehlers' work in technical analysis?",
    "o": [
     "It isn't; Ehlers never created any indicator relevant to financial analysis",
     "Because Ehlers dealt only with calculating broker commissions",
     "Because Ehlers' work stayed purely theoretical, with no practical application",
     "He brought many signal-processing techniques from engineering into financial market analysis"
    ],
    "e": "John Ehlers brought many signal-processing techniques from engineering into the analysis of financial markets."
   }
  ]
 },
 "484": {
  "t": "Downside Tasuki Gap Pattern",
  "s": "The bearish mirror image of the Upside Tasuki Gap",
  "cards": [
   {
    "t": "What is the Downside Tasuki Gap pattern?",
    "b": "<p>The mirror image of the <strong style=\"color:#CC66FF\">Upside Tasuki Gap</strong> you learned earlier: after a falling gap, two red candles, then a green candle that closes inside the gap.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"12.0\" x2=\"118.0\" y2=\"70.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"26.5\" width=\"16\" height=\"36.2\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"70.0\" x2=\"150.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"77.2\" width=\"16\" height=\"43.5\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"91.8\" x2=\"182.0\" y2=\"128.0\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"99.0\" width=\"16\" height=\"21.8\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Downside Tasuki Gap: falling gap, then a partial pullback</p>"
   },
   {
    "t": "What does the Downside Tasuki Gap signal?",
    "b": "<p>Like the upside version, it is a <strong style=\"color:#CC66FF\">continuation pattern</strong> — it confirms that the original downtrend will continue.</p>"
   },
   {
    "t": "Why does it matter here too that the gap isn't fully filled?",
    "b": "<p>If the green candle <strong style=\"color:#CC66FF\">doesn't reach</strong> the upper edge of the gap, it shows the underlying bearish strength is still present.</p>"
   },
   {
    "t": "Why learn these pattern pairs symmetrically?",
    "b": "<p>Understanding the <strong style=\"color:#CC66FF\">bullish and bearish versions</strong> as mirror images helps you recognise patterns faster in both trend directions.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the Downside Tasuki Gap pattern?",
    "o": [
     "After a falling gap, two red candles, then a green candle closing inside the gap",
     "After a falling gap, one green candle that fills the gap completely",
     "Two green candles after a rising gap, contradicting the bearish name",
     "Two green candles after a rising gap"
    ],
    "e": "The Downside Tasuki Gap is the mirror of the Upside Tasuki Gap: after a falling gap, two red candles, then a green candle closing inside the gap."
   },
   {
    "q": "What does the Downside Tasuki Gap pattern signal?",
    "o": [
     "The end of the decline and an immediate bullish turn",
     "A trend reversal, signalling the immediate start of a bullish move",
     "The end of the downtrend and a bullish reversal",
     "A continuation pattern, confirming the original downtrend continues"
    ],
    "e": "Like the upside version, it is a continuation pattern confirming the original downtrend."
   },
   {
    "q": "Why does it matter that the gap isn't fully filled in the Downside Tasuki Gap?",
    "o": [
     "If the green candle doesn't reach the gap's upper edge, it shows bearish strength is still present",
     "Because the Downside Tasuki Gap has nothing to do with the concept of a gap",
     "Because filling it completely strengthens the trend continuation",
     "Because fully filling the gap would always give a stronger bearish signal"
    ],
    "e": "If the green candle doesn't reach the gap's upper edge, it shows the underlying bearish strength is still present."
   },
   {
    "q": "Why learn bullish and bearish pattern pairs symmetrically?",
    "o": [
     "Understanding them as mirror images helps you recognise patterns faster in both trend directions",
     "It isn't important; knowing one version is enough, the other is unnecessary",
     "Because bullish and bearish patterns are never related in any way",
     "Because symmetric learning always slows down pattern recognition"
    ],
    "e": "Understanding bullish and bearish versions as mirror images helps you recognise patterns faster in both trend directions."
   }
  ]
 },
 "486": {
  "t": "Shortened Day-Trading Variant of the Coppock Curve",
  "s": "How a long-term indicator can be applied on shorter timeframes",
  "cards": [
   {
    "t": "What was the original limitation of the Coppock Curve you learned earlier?",
    "b": "<p>The original Coppock Curve was designed for the <strong style=\"color:#CC66FF\">monthly timeframe</strong>, which is too slow for intraday trading.</p>"
   },
   {
    "t": "How do some traders apply it to shorter timeframes?",
    "b": "<p>Some traders <strong style=\"color:#CC66FF\">shorten the periods</strong> and apply it to hourly or intraday charts, hoping for faster signals.</p>"
   },
   {
    "t": "Why is this approach risky?",
    "b": "<p>The original Coppock was calibrated <strong style=\"color:#CC66FF\">specifically</strong> for long-term parameters — simply shortening them doesn't guarantee it works just as well.</p>"
   },
   {
    "t": "What is the practical lesson?",
    "b": "<p>Before applying an indicator <strong style=\"color:#CC66FF\">designed for the long term</strong> to a shorter timeframe, always test it on your own data; don't assume it transfers automatically.</p>"
   }
  ],
  "qs": [
   {
    "q": "What was the original limitation of the Coppock Curve you learned earlier?",
    "o": [
     "It was designed for the monthly timeframe, which is too slow for intraday trading",
     "It never had any limitation and worked equally well on every timeframe",
     "It could only be calculated on stock indices",
     "It was too fast, so it only worked on minute charts"
    ],
    "e": "The original Coppock Curve was designed for the monthly timeframe, which is too slow for intraday trading."
   },
   {
    "q": "How do some traders apply the Coppock Curve to shorter timeframes?",
    "o": [
     "Always using the same monthly parameters, with no changes at all",
     "By shortening the periods for hourly or intraday charts, hoping for faster signals",
     "Using it only to calculate broker commissions, for nothing else",
     "They never apply it to other timeframes; it is used only on monthly charts"
    ],
    "e": "Some traders shorten the periods and apply it to hourly or intraday charts, hoping for faster signals."
   },
   {
    "q": "Why is moving the Coppock Curve to a shorter timeframe risky?",
    "o": [
     "Because the Coppock Curve can never be applied to any timeframe except monthly",
     "Because a shorter timeframe always automatically improves the indicator's accuracy",
     "It isn't risky; it always works equally well on every timeframe without exception",
     "The original was calibrated for long-term parameters; shortening them doesn't guarantee similar effectiveness"
    ],
    "e": "The original Coppock was calibrated specifically for long-term parameters; simply shortening them doesn't guarantee it works as well."
   },
   {
    "q": "What is the practical lesson of moving the Coppock Curve to another timeframe?",
    "o": [
     "Never experiment with other timeframes; only the original parameters may be used",
     "We can always assume a long-term indicator automatically works well on shorter timeframes",
     "Testing is never needed; rules of thumb are enough",
     "Always test on your own data; don't assume it transfers automatically"
    ],
    "e": "Before applying a long-term indicator to a shorter timeframe, always test it on your own data and don't assume it transfers automatically."
   }
  ]
 },
 "490": {
  "t": "Schaff Trend Cycle",
  "s": "A blend of MACD and Stochastic for faster signals",
  "cards": [
   {
    "t": "What is the idea behind the Schaff Trend Cycle?",
    "b": "<p>Doug Schaff developed a <strong style=\"color:#CC66FF\">Stochastic-style calculation applied to the MACD</strong> you learned earlier, promising faster, less lagging signals.</p>"
   },
   {
    "t": "Why does it promise faster signals than a plain MACD?",
    "b": "<p>The Stochastic-style <strong style=\"color:#CC66FF\">rescaling</strong> makes the indicator more sensitive to short-term changes in momentum.</p>"
   },
   {
    "t": "What range does the Schaff Trend Cycle move in?",
    "b": "<p>Like the <strong style=\"color:#CC66FF\">Stochastic</strong>, it moves on a 0–100 scale with overbought/oversold zones.</p>"
   },
   {
    "t": "Why does the risk of false signals matter here too?",
    "b": "<p>The <strong style=\"color:#CC66FF\">price</strong> of reacting faster is often more false signals, especially in volatile or sideways markets — the trade-off principle you learned earlier applies here as well.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the idea behind the Schaff Trend Cycle?",
    "o": [
     "A Stochastic-style calculation applied to the MACD, for faster signals",
     "The product of RSI and volume",
     "A simple, smoothed version of the RSI",
     "The simple product of the RSI and volume"
    ],
    "e": "Doug Schaff developed a Stochastic-style calculation applied to the MACD, promising faster, less lagging signals."
   },
   {
    "q": "Why does the Schaff Trend Cycle promise faster signals than a plain MACD?",
    "o": [
     "Because the MACD is always faster than any Stochastic-based indicator",
     "It isn't faster; it always reacts more slowly than the traditional MACD",
     "The Stochastic-style rescaling makes it more sensitive to short-term momentum changes",
     "Because the Schaff Trend Cycle has nothing to do with the MACD; it is entirely independent"
    ],
    "e": "The Stochastic-style rescaling makes the indicator more sensitive to short-term changes in momentum."
   },
   {
    "q": "On what scale does the Schaff Trend Cycle move?",
    "o": [
     "Between -1 and +1, like correlation",
     "Between -1 and 0, only negative values",
     "Between 0 and 100, like the Stochastic",
     "Between -1 and +1, like the BOP"
    ],
    "e": "Like the Stochastic, it moves on a 0–100 scale with overbought/oversold zones."
   },
   {
    "q": "Why does the risk of false signals matter for the Schaff Trend Cycle too?",
    "o": [
     "It doesn't; this indicator never gives a false signal in any market condition",
     "Because faster indicators are always more accurate than slower ones",
     "Because the risk of false signals is never linked to signal speed",
     "The price of reacting faster is often more false signals, especially in volatile or sideways markets"
    ],
    "e": "The price of reacting faster is often more false signals, especially in volatile or sideways markets; the trade-off principle applies here too."
   }
  ]
 },
 "492": {
  "t": "Upside Side-by-Side White Lines",
  "s": "Two similar-sized, parallel green candles after a gap",
  "cards": [
   {
    "t": "What defines the Upside Side-by-Side White Lines pattern?",
    "b": "<p>After a rising <strong style=\"color:#CC66FF\">gap</strong>, two similar-sized, roughly <strong style=\"color:#CC66FF\">parallel green candles</strong> — both confirm the bullish direction.</p><svg viewBox=\"0 0 300 140\" xmlns=\"http://www.w3.org/2000/svg\" style=\"background:#0b0e14;border-radius:8px;margin:8px 0\"><line x1=\"118.0\" y1=\"12.0\" x2=\"118.0\" y2=\"96.4\" stroke=\"#ff1744\" stroke-width=\"1.5\"/><rect x=\"110.0\" y=\"33.1\" width=\"16\" height=\"52.7\" fill=\"#ff1744\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"150.0\" y1=\"12.0\" x2=\"150.0\" y2=\"117.5\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"142.0\" y=\"33.1\" width=\"16\" height=\"73.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/><line x1=\"182.0\" y1=\"22.5\" x2=\"182.0\" y2=\"128.0\" stroke=\"#00e676\" stroke-width=\"1.5\"/><rect x=\"174.0\" y=\"43.6\" width=\"16\" height=\"73.8\" fill=\"#00e676\" stroke=\"#ffffff\" stroke-opacity=\"0.6\" stroke-width=\"0.7\"/></svg><p style=\"font-size:10px;color:#64748b\">Side-by-Side: two similar-sized green candles standing side by side after a gap</p>"
   },
   {
    "t": "Why does it matter that the two candles are similar in size?",
    "b": "<p>Similar size and <strong style=\"color:#CC66FF\">opening price</strong> show that buying pressure stayed stable and consistent after the gap rather than weakening.</p>"
   },
   {
    "t": "What does this pattern signal?",
    "b": "<p>It is a <strong style=\"color:#CC66FF\">continuation pattern</strong> — it confirms the gap is genuine and the bullish trend may continue.</p>"
   },
   {
    "t": "Why is it rare in real markets?",
    "b": "<p>The condition of an exact, similar-sized <strong style=\"color:#CC66FF\">candle pair</strong> is met perfectly less often than simpler patterns with fewer conditions.</p>"
   }
  ],
  "qs": [
   {
    "q": "What defines the Upside Side-by-Side White Lines pattern?",
    "o": [
     "Two candles of different colours after a rising gap",
     "Two red candles after a falling gap, contradicting the bullish name",
     "Two similar-sized, parallel green candles after a rising gap",
     "Two red candles of different sizes after a falling gap"
    ],
    "e": "The Upside Side-by-Side White Lines consists of two similar-sized, roughly parallel green candles after a rising gap."
   },
   {
    "q": "Why does it matter that the two candles are similar in size in this pattern?",
    "o": [
     "Because similar size always signals weakening, not stable, buying pressure",
     "It doesn't matter; candle size never affects the pattern's meaning",
     "Because only one candle's size is relevant; the other is irrelevant",
     "Similar size shows buying pressure stayed stable and consistent after the gap"
    ],
    "e": "Similar size and opening price show buying pressure stayed stable and consistent after the gap rather than weakening."
   },
   {
    "q": "What does the Upside Side-by-Side White Lines pattern signal?",
    "o": [
     "A continuation pattern, confirming the gap is genuine and the trend may continue",
     "An imminent downward reversal",
     "A reversal into a falling trend, starting a bearish leg right away",
     "That the gap is false and the trend is reversing"
    ],
    "e": "It is a continuation pattern confirming the gap is genuine and the bullish trend may continue."
   },
   {
    "q": "Why is this pattern rare in real markets?",
    "o": [
     "Because candle sizes are never similar",
     "Because the pattern can only form at weekends",
     "Because gaps never occur",
     "The condition of an exact, similar-sized candle pair is met perfectly less often"
    ],
    "e": "The condition of an exact, similar-sized candle pair is met perfectly less often than simpler patterns with fewer conditions."
   }
  ]
 },
 "495": {
  "t": "Volatility Ratio Indicator",
  "s": "A simple ratio of the current range to a reference range",
  "cards": [
   {
    "t": "What is the idea behind the Volatility Ratio?",
    "b": "<p>A simple measure that compares the <strong style=\"color:#CC66FF\">current period's range</strong> with an earlier reference range, as a ratio.</p>"
   },
   {
    "t": "What does a Volatility Ratio above 1 mean?",
    "b": "<p>A <strong style=\"color:#CC66FF\">value above 1</strong> means current volatility is higher than in the reference period.</p>"
   },
   {
    "t": "How is it simpler than the ATR?",
    "b": "<p>The Volatility Ratio gives a <strong style=\"color:#CC66FF\">raw, easy-to-read</strong> ratio, while the ATR is a smoothed, absolute value that is less intuitive for comparison.</p>"
   },
   {
    "t": "What is it useful for in practice?",
    "b": "<p>It's handy for a quick, <strong style=\"color:#CC66FF\">visual check</strong> of how much the current market move differs from \"normal\".</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the idea behind the Volatility Ratio?",
    "o": [
     "The change in daily trading volume",
     "It compares the current period's range with an earlier reference range, as a ratio",
     "The simple difference between today's and yesterday's close",
     "The simple difference between today's close and yesterday's close"
    ],
    "e": "The Volatility Ratio is a simple measure that compares the current period's range with an earlier reference range, as a ratio."
   },
   {
    "q": "What does a Volatility Ratio above 1 mean?",
    "o": [
     "That current volatility is higher than in the reference period",
     "That current volatility is lower than the reference",
     "Nothing; a value above 1 never has real meaning for this measure",
     "That current volatility is lower than in the reference period"
    ],
    "e": "A value above 1 means current volatility is higher than in the reference period."
   },
   {
    "q": "How is the Volatility Ratio simpler than the ATR?",
    "o": [
     "It gives a raw, easy-to-read ratio, while the ATR is a smoothed, absolute value",
     "The Volatility Ratio is always more complicated than the ATR",
     "It is smoother than the ATR, so it lags more",
     "The ATR is simpler because it gives a raw ratio"
    ],
    "e": "The Volatility Ratio gives a raw, easy-to-read ratio, while the ATR is a smoothed, absolute value that is less intuitive for comparison."
   },
   {
    "q": "What is the Volatility Ratio useful for in practice?",
    "o": [
     "Forecasting trend direction over the long term",
     "Calculating the price target",
     "Predicting the end of a long-term trend",
     "A quick, visual check of how much the current move differs from 'normal'"
    ],
    "e": "It's handy for a quick, visual check of how much the current market move differs from 'normal'."
   }
  ]
 },
 "498": {
  "t": "Trend Exhaustion Index",
  "s": "A simple measure combining trend length and speed",
  "cards": [
   {
    "t": "What is the idea behind the Trend Exhaustion Index?",
    "b": "<p>A simple concept combining the <strong style=\"color:#CC66FF\">duration and speed of a trend</strong>, signalling when a move may statistically \"run out of steam\".</p>"
   },
   {
    "t": "Why consider the length of a trend?",
    "b": "<p>An <strong style=\"color:#CC66FF\">unusually long</strong> trend is statistically more likely to be nearing its end than a fresh move that has just begun.</p>"
   },
   {
    "t": "How does this relate to the Advance Block and Deliberation patterns you learned earlier?",
    "b": "<p>Same principle, just <strong style=\"color:#CC66FF\">quantified</strong> — the candlestick patterns capture signs of exhaustion visually, this index tries to capture them numerically.</p>"
   },
   {
    "t": "Why is it only a supporting tool, not a standalone signal?",
    "b": "<p>Trend length alone <strong style=\"color:#CC66FF\">doesn't guarantee</strong> a reversal — a strong trend can continue for a long time, so it's best used together with other signals.</p>"
   }
  ],
  "qs": [
   {
    "q": "What is the idea behind the Trend Exhaustion Index?",
    "o": [
     "It shows trend direction, ignoring duration",
     "It combines trend duration and speed, signalling when a move may statistically run out of steam",
     "It shows only the trend's direction, not its duration",
     "It marks daily volume peaks, regardless of the trend"
    ],
    "e": "The Trend Exhaustion Index combines trend duration and speed, signalling when a move may statistically 'run out of steam'."
   },
   {
    "q": "Why is it important to consider a trend's length?",
    "o": [
     "It isn't; a trend's length never affects the likelihood of a reversal",
     "Because long trends are always weaker than short, fresh moves",
     "An unusually long trend is statistically more likely to be nearing its end",
     "Because trend length is relevant only for calculating broker commissions"
    ],
    "e": "An unusually long trend is statistically more likely to be nearing its end than a fresh move that has just begun."
   },
   {
    "q": "How does the Trend Exhaustion Index relate to the Advance Block and Deliberation patterns you learned earlier?",
    "o": [
     "The index measures the opposite of these patterns: trend acceleration",
     "Same principle, quantified: the candle patterns show exhaustion visually, this index numerically",
     "The Trend Exhaustion Index always contradicts the logic of these patterns",
     "Advance Block and Deliberation are never related to trend exhaustion"
    ],
    "e": "Same principle, just quantified — the candlestick patterns capture exhaustion visually, this index tries to capture it numerically."
   },
   {
    "q": "Why is the Trend Exhaustion Index only a supporting tool, not a standalone signal?",
    "o": [
     "Because it is only a theoretical concept, never applicable in practice",
     "Trend length alone doesn't guarantee a reversal; a strong trend can continue for a long time",
     "Because it always gives a sufficient, perfect signal on its own, with nothing else needed",
     "Because the Trend Exhaustion Index never gives useful, practical information"
    ],
    "e": "Trend length alone doesn't guarantee a reversal; a strong trend can continue for a long time, so use it together with other signals."
   }
  ]
 },
 "517": {
  "t": "Trend-Following vs. Mean-Reversion Strategies",
  "s": "Two opposing philosophies — which works when?",
  "cards": [
   {
    "t": "Two fundamentally opposing philosophies",
    "b": "<p>A <strong style=\"color:#CC66FF\">trend-following</strong> strategy assumes that \"price in motion keeps moving that way\" — it picks the direction and goes with it (e.g. an EMA crossover). A <strong style=\"color:#CC66FF\">mean-reversion</strong> strategy assumes the opposite: after an extreme move, price pulls back toward its average (e.g. RSI oversold/overbought levels).</p>"
   },
   {
    "t": "When does trend following work well?",
    "b": "<p>In strongly trending markets (e.g. a clean bull-market phase) trend-following strategies perform well because they ride long, directional moves. In sideways (range-bound), directionless markets, though, they often get caught in \"whipsaw\": a series of false signals and small losses.</p>"
   },
   {
    "t": "When does mean reversion work well?",
    "b": "<p>In a sideways market moving within a range, mean reversion performs well: it bounces at the extremes. In a strong, persistent trend, however, it is dangerous — it \"catches a falling knife\" (buying the dip right before a real trend reversal), because it assumes a return while the market keeps moving in one direction.</p>"
   },
   {
    "t": "The practical lesson",
    "b": "<p>There is no single strategy that is \"always better\" — the STATE of the market (trending or sideways) decides which philosophy fits better. That's why it's worth trying both strategies in the Backtester on the same asset and period, and observing: which performed better, and was the market trending or ranging at the time?</p>"
   }
  ],
  "qs": [
   {
    "q": "What does a trend-following strategy assume?",
    "o": [
     "Price never moves in trends",
     "Price always returns to its average",
     "Price in motion will probably keep moving in the same direction",
     "Volume always matters more than direction"
    ],
    "e": "A trend-following strategy bets on the direction continuing — that's why it moves with the market in one direction."
   },
   {
    "q": "What does a mean-reversion strategy assume?",
    "o": [
     "After an extreme move, price pulls back toward its average",
     "Volume is irrelevant",
     "A trend always lasts forever",
     "Price never stops trending"
    ],
    "e": "Mean reversion bets on a bounce: after an excessive move it expects a correction toward the average."
   },
   {
    "q": "In what market environment does a trend-following strategy typically suffer?",
    "o": [
     "It suffers only with cryptocurrencies",
     "It never suffers in any environment",
     "In sideways, directionless (range-bound) markets — due to false signals (whipsaw)",
     "In strongly, persistently trending markets"
    ],
    "e": "In sideways markets trend-following signals are often false (whipsaw), because there is no lasting direction to follow."
   },
   {
    "q": "What is the danger of a mean-reversion strategy BEFORE a real, lasting trend reversal?",
    "o": [
     "It is dangerous only when leverage is 1x",
     "It is dangerous only for stocks, not crypto",
     "It can \"catch a falling knife\" — it expects a bounce while the market actually keeps moving one way",
     "It has no danger at all; it is always safe"
    ],
    "e": "If the market is actually in a lasting trend reversal, a mean-reversion strategy waiting for the \"bounce\" can run into a string of losses because price keeps going in that direction."
   }
  ]
 }
});
